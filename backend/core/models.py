from django.conf import settings
from django.db import models

class Service(models.Model):
    slug = models.SlugField(unique=True)
    title = models.CharField(max_length=140)
    summary = models.TextField(max_length=600)
    category = models.CharField(max_length=50, choices=[("kpo", "KPO"), ("transaction", "Transaction Processing"), ("ai", "Agentic AI"), ("admissions", "Admissions Outsourcing"), ("accounting", "Accounting Outsourcing"), ("it", "IT & Technology Services")])
    published = models.BooleanField(default=True)
    sort_order = models.PositiveIntegerField(default=0)
    detail = models.TextField(blank=True, help_text="Public description for service detail page")
    capability_status = models.CharField(max_length=20, choices=[
        ("planned", "Planned offering"), ("concept", "Concept / R&D"),
        ("active", "Verified active")], default="planned")
    updated_at = models.DateTimeField(auto_now=True, null=True)

    class Meta:
        ordering = ["sort_order", "id"]

    def __str__(self):
        return self.title

class Inquiry(models.Model):
    SERVICE_CHOICES = [("kpo", "KPO"), ("transaction", "Transaction Processing"), ("ai", "Agentic AI"), ("admissions", "Admissions Outsourcing"), ("accounting", "Accounting Outsourcing"), ("it", "IT Services"), ("general", "General Inquiry")]
    name = models.CharField(max_length=100)
    email = models.EmailField()
    company = models.CharField(max_length=150, blank=True)
    country = models.CharField(max_length=100, blank=True)
    service = models.CharField(max_length=20, choices=SERVICE_CHOICES, default="general")
    message = models.TextField(max_length=3000)
    created_at = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=20, choices=[
        ("new", "New"), ("contacted", "Contacted"),
        ("qualified", "Qualified"), ("proposal_sent", "Proposal Sent"),
        ("won", "Won"), ("lost", "Lost"), ("closed", "Closed"),
    ], default="new")
    assigned_to = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL,
                                    null=True, blank=True, related_name="assigned_rtc_inquiries")

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name} — {self.service}"

class Job(models.Model):
    title = models.CharField(max_length=150)
    location = models.CharField(max_length=120)
    employment_type = models.CharField(max_length=60, default="Full-time")
    summary = models.TextField()
    published = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

class Article(models.Model):
    slug = models.SlugField(unique=True)
    title = models.CharField(max_length=180)
    excerpt = models.CharField(max_length=300)
    body = models.TextField()
    published = models.BooleanField(default=False)
    published_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ["-published_at", "-id"]

    def __str__(self):
        return self.title



class Industry(models.Model):
    name = models.CharField(max_length=150)
    slug = models.SlugField(unique=True)
    detail = models.TextField(max_length=1200)
    published = models.BooleanField(default=False)
    sort_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["sort_order", "id"]
        verbose_name_plural = "Industries"

    def __str__(self):
        return self.name


class RFPRequest(models.Model):
    inquiry = models.OneToOneField(Inquiry, on_delete=models.PROTECT, related_name="rfp")
    project_title = models.CharField(max_length=180)
    estimated_volume = models.CharField(max_length=120, blank=True)
    preferred_timeline = models.CharField(max_length=120, blank=True)
    budget_range = models.CharField(max_length=80, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"RFP #{self.pk}: {self.project_title}"


class InquiryActivity(models.Model):
    inquiry = models.ForeignKey(Inquiry, on_delete=models.CASCADE, related_name="activities")
    actor = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, blank=True,
                              on_delete=models.SET_NULL)
    action = models.CharField(max_length=35)
    note = models.CharField(max_length=400, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at", "-id"]
        verbose_name_plural = "Inquiry activities"

    def __str__(self):
        return f"{self.inquiry_id}: {self.action}"
