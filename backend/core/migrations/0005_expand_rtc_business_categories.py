from django.db import migrations, models

class Migration(migrations.Migration):
    dependencies = [("core", "0004_inquiry_rfp_management")]
    operations = [
        migrations.AlterField(
            model_name="service", name="category",
            field=models.CharField(max_length=50, choices=[
                ("kpo", "KPO"), ("transaction", "Transaction Processing"),
                ("ai", "Agentic AI"), ("admissions", "Admissions Outsourcing"),
                ("accounting", "Accounting Outsourcing"), ("it", "IT & Technology Services")
            ]),
        ),
        migrations.AlterField(
            model_name="inquiry", name="service",
            field=models.CharField(max_length=20, default="general", choices=[
                ("kpo", "KPO"), ("transaction", "Transaction Processing"),
                ("ai", "Agentic AI"), ("admissions", "Admissions Outsourcing"),
                ("accounting", "Accounting Outsourcing"), ("it", "IT Services"),
                ("general", "General Inquiry")
            ]),
        ),
    ]
