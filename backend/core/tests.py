from django.test import TestCase
from rest_framework.test import APIClient
from .models import Inquiry, Service, Article, Industry, RFPRequest, InquiryActivity
from django.utils import timezone

class ApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_health(self):
        self.assertEqual(self.client.get("/api/health/").status_code, 200)

    def test_only_published_services(self):
        Service.objects.create(slug="live", title="Live", summary="Public", category="kpo", published=True)
        Service.objects.create(slug="draft", title="Draft", summary="Private", category="ai", published=False)
        self.assertEqual(len(self.client.get("/api/services/").json()), 1)

    def test_inquiry_validated_and_saved(self):
        payload = {"name": "Tester", "email": "tester@example.com", "service": "kpo", "message": "Please contact me about this project."}
        self.assertEqual(self.client.post("/api/inquiries/", payload).status_code, 201)
        self.assertEqual(Inquiry.objects.count(), 1)

    def test_honeypot_rejected(self):
        payload = {"name": "Bot", "email": "bot@example.com", "service": "kpo", "message": "Please contact me about this project.", "website": "spam.test"}
        self.assertEqual(self.client.post("/api/inquiries/", payload).status_code, 400)

    def test_article_visibility(self):
        Article.objects.create(slug="public", title="Public", excerpt="Visible", body="Example", published=True, published_at=timezone.now())
        Article.objects.create(slug="private", title="Private", excerpt="Hidden", body="Example", published=False)
        self.assertEqual(len(self.client.get("/api/articles/").json()), 1)
        self.assertEqual(self.client.get("/api/articles/private/").status_code, 404)

    def test_invalid_email_rejected(self):
        payload = {"name": "Tester", "email": "not-an-email", "service": "kpo", "message": "Please contact me about this project."}
        self.assertEqual(self.client.post("/api/inquiries/", payload).status_code, 400)



class ContentV32Tests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_service_readiness_is_public_but_draft_is_not(self):
        Service.objects.create(slug="a-service", title="A Service", summary="Example", category="ai", capability_status="concept", published=True)
        Service.objects.create(slug="secret-service", title="Secret", summary="Hidden", category="ai", published=False)
        response = self.client.get("/api/services/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.json()), 1)
        self.assertEqual(response.json()[0]["capability_status"], "concept")

    def test_only_published_industries(self):
        Industry.objects.create(name="Public Industry", slug="public-industry", detail="Scenario", published=True)
        Industry.objects.create(name="Hidden Industry", slug="hidden-industry", detail="Draft", published=False)
        response = self.client.get("/api/industries/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual([item["slug"] for item in response.json()], ["public-industry"])


class RFPTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.payload = {
            "name": "Example Contact", "email": "example@example.org",
            "company": "Demo Corp", "country": "Canada", "service": "kpo",
            "message": "Please provide a proposal for business research support.",
            "project_title": "Research support", "preferred_timeline": "Next quarter",
        }

    def test_rfp_creates_lead_and_request(self):
        response = self.client.post("/api/rfp/", self.payload)
        self.assertEqual(response.status_code, 201)
        self.assertEqual(Inquiry.objects.count(), 1)
        self.assertEqual(RFPRequest.objects.count(), 1)
        self.assertEqual(InquiryActivity.objects.filter(action="rfp_submitted").count(), 1)
        self.assertEqual(Inquiry.objects.first().status, "new")

    def test_rfp_invalid_email_rejected(self):
        payload = dict(self.payload, email="invalid-email")
        self.assertEqual(self.client.post("/api/rfp/", payload).status_code, 400)
        self.assertEqual(Inquiry.objects.count(), 0)

    def test_rfp_honeypot_rejected(self):
        payload = dict(self.payload, website="https://spam.example")
        self.assertEqual(self.client.post("/api/rfp/", payload).status_code, 400)
        self.assertEqual(Inquiry.objects.count(), 0)

    def test_public_cannot_read_leads(self):
        self.assertNotEqual(self.client.get("/api/rfp/").status_code, 200)


from django.contrib.auth import get_user_model
from django.contrib.auth.models import Permission
from django.test import override_settings
from django.core import mail
from django.db import transaction

class DashboardV34Tests(TestCase):
    def setUp(self):
        User = get_user_model()
        self.staff = User.objects.create_user(username="rtc-staff", password="test-pass-please-change", is_staff=True)
        self.client.force_login(self.staff)

    def test_staff_without_inquiry_permission_denied(self):
        self.assertEqual(self.client.get("/admin/rtc-dashboard/").status_code, 403)

    def test_permitted_staff_sees_real_aggregates_not_emails(self):
        perm = Permission.objects.get(codename="view_inquiry", content_type__app_label="core")
        self.staff.user_permissions.add(perm)
        Inquiry.objects.create(name="Demo", email="secret@example.com", service="kpo", country="Canada", message="Example test message", status="new")
        response = self.client.get("/admin/rtc-dashboard/?period=all")
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Canada")
        self.assertContains(response, "Total inquiries")
        self.assertNotContains(response, "secret@example.com")

    def test_anonymous_cannot_read_dashboard(self):
        self.client.logout()
        response = self.client.get("/admin/rtc-dashboard/")
        self.assertEqual(response.status_code, 302)

class EmailV34Tests(TestCase):
    @override_settings(RTC_NOTIFICATION_EMAIL="operations@example.com",
                       DEFAULT_FROM_EMAIL="noreply@example.com",
                       EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend")
    def test_rfp_email_sent_after_commit(self):
        payload = {"name": "Demo", "email": "demo@example.com", "service": "kpo",
                   "message": "Need a quote for business research work.", "project_title": "Sample RFP"}
        with self.captureOnCommitCallbacks(execute=True):
            response = self.client.post("/api/rfp/", payload)
        self.assertEqual(response.status_code, 201)
        self.assertEqual(len(mail.outbox), 1)
        self.assertIn("RFP", mail.outbox[0].subject)
        self.assertNotIn("Need a quote", mail.outbox[0].body)

    @override_settings(RTC_NOTIFICATION_EMAIL="",
                       EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend")
    def test_notification_disabled_by_default(self):
        payload = {"name": "Demo", "email": "demo@example.com", "service": "kpo",
                   "message": "Please send details of available research services."}
        with self.captureOnCommitCallbacks(execute=True):
            response = self.client.post("/api/inquiries/", payload)
        self.assertEqual(response.status_code, 201)
        self.assertEqual(len(mail.outbox), 0)
