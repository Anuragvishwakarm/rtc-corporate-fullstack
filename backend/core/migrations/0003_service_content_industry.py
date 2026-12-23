from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [("core", "0002_article")]
    operations = [
        migrations.AddField(model_name="service", name="detail", field=models.TextField(blank=True, help_text="Public description for service detail page")),
        migrations.AddField(model_name="service", name="capability_status", field=models.CharField(max_length=20, choices=[("planned", "Planned offering"), ("concept", "Concept / R&D"), ("active", "Verified active")], default="planned")),
        migrations.AddField(model_name="service", name="updated_at", field=models.DateTimeField(auto_now=True, null=True)),
        migrations.CreateModel(name="Industry", fields=[
            ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
            ("name", models.CharField(max_length=150)),
            ("slug", models.SlugField(unique=True)),
            ("detail", models.TextField(max_length=1200)),
            ("published", models.BooleanField(default=False)),
            ("sort_order", models.PositiveIntegerField(default=0))],
            options={"ordering": ["sort_order", "id"], "verbose_name_plural": "Industries"}),
    ]
