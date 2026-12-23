from django.conf import settings
from django.db import migrations, models
import django.db.models.deletion


class Migration(migrations.Migration):
    dependencies = [("core", "0003_service_content_industry"), migrations.swappable_dependency(settings.AUTH_USER_MODEL)]
    operations = [
        migrations.AlterField(model_name="inquiry", name="status", field=models.CharField(
            max_length=20, default="new", choices=[
                ("new", "New"), ("contacted", "Contacted"),
                ("qualified", "Qualified"), ("proposal_sent", "Proposal Sent"),
                ("won", "Won"), ("lost", "Lost"), ("closed", "Closed"),
            ])),
        migrations.AddField(model_name="inquiry", name="assigned_to", field=models.ForeignKey(
            to=settings.AUTH_USER_MODEL, on_delete=django.db.models.deletion.SET_NULL,
            null=True, blank=True, related_name="assigned_rtc_inquiries")),
        migrations.CreateModel(name="RFPRequest", fields=[
            ("id", models.BigAutoField(primary_key=True, serialize=False, auto_created=True, verbose_name="ID")),
            ("project_title", models.CharField(max_length=180)),
            ("estimated_volume", models.CharField(max_length=120, blank=True)),
            ("preferred_timeline", models.CharField(max_length=120, blank=True)),
            ("budget_range", models.CharField(max_length=80, blank=True)),
            ("created_at", models.DateTimeField(auto_now_add=True)),
            ("inquiry", models.OneToOneField(to="core.inquiry", on_delete=django.db.models.deletion.PROTECT, related_name="rfp")),
        ]),
        migrations.CreateModel(name="InquiryActivity", fields=[
            ("id", models.BigAutoField(primary_key=True, serialize=False, auto_created=True, verbose_name="ID")),
            ("action", models.CharField(max_length=35)),
            ("note", models.CharField(max_length=400, blank=True)),
            ("created_at", models.DateTimeField(auto_now_add=True)),
            ("actor", models.ForeignKey(to=settings.AUTH_USER_MODEL, null=True, blank=True, on_delete=django.db.models.deletion.SET_NULL)),
            ("inquiry", models.ForeignKey(to="core.inquiry", on_delete=django.db.models.deletion.CASCADE, related_name="activities")),
        ], options={"ordering": ["-created_at", "-id"], "verbose_name_plural": "Inquiry activities"}),
    ]
