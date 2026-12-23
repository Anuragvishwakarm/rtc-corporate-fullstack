from django.db import migrations, models

class Migration(migrations.Migration):
    initial = True
    dependencies = []
    operations = [
        migrations.CreateModel(name="Service", fields=[
            ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
            ("slug", models.SlugField(unique=True)), ("title", models.CharField(max_length=140)),
            ("summary", models.TextField(max_length=600)),
            ("category", models.CharField(choices=[("kpo", "KPO"), ("transaction", "Transaction Processing"), ("ai", "Agentic AI")], max_length=50)),
            ("published", models.BooleanField(default=True)), ("sort_order", models.PositiveIntegerField(default=0))],
            options={"ordering": ["sort_order", "id"]}),
        migrations.CreateModel(name="Inquiry", fields=[
            ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
            ("name", models.CharField(max_length=100)), ("email", models.EmailField(max_length=254)),
            ("company", models.CharField(blank=True, max_length=150)), ("country", models.CharField(blank=True, max_length=100)),
            ("service", models.CharField(choices=[("kpo", "KPO"), ("transaction", "Transaction Processing"), ("ai", "Agentic AI"), ("general", "General Inquiry")], default="general", max_length=20)),
            ("message", models.TextField(max_length=3000)), ("created_at", models.DateTimeField(auto_now_add=True)),
            ("status", models.CharField(choices=[("new", "New"), ("contacted", "Contacted"), ("closed", "Closed")], default="new", max_length=20))],
            options={"ordering": ["-created_at"]}),
        migrations.CreateModel(name="Job", fields=[
            ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
            ("title", models.CharField(max_length=150)), ("location", models.CharField(max_length=120)),
            ("employment_type", models.CharField(default="Full-time", max_length=60)),
            ("summary", models.TextField()), ("published", models.BooleanField(default=False)),
            ("created_at", models.DateTimeField(auto_now_add=True))]),
    ]

