from django.db import migrations, models

class Migration(migrations.Migration):
    dependencies = [("core", "0001_initial")]
    operations = [migrations.CreateModel(name="Article", fields=[
        ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
        ("slug", models.SlugField(unique=True)), ("title", models.CharField(max_length=180)),
        ("excerpt", models.CharField(max_length=300)), ("body", models.TextField()),
        ("published", models.BooleanField(default=False)),
        ("published_at", models.DateTimeField(blank=True, null=True))],
        options={"ordering": ["-published_at", "-id"]})]

