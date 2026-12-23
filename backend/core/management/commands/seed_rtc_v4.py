from django.core.management.base import BaseCommand
from core.models import Service

# Seed only missing records. Never overwrite existing Django Admin edits.
SERVICES = [
    ("rtc-admissions-outsourcing", "Admissions & Education Process Outsourcing", "admissions",
     "Application coordination, documentation and admissions-process support.", "planned"),
    ("rtc-accounting-outsourcing", "Accounting & Finance Process Outsourcing", "accounting",
     "Bookkeeping support, financial data processing and reconciliation workflows.", "planned"),
    ("rtc-it-solutions", "IT & Technology Solutions", "it",
     "Exploring web applications, software solutions and API integration services.", "planned"),
]
class Command(BaseCommand):
    help = "Create optional draft V4 service categories without modifying existing data"
    def handle(self, *args, **kwargs):
        for index, (slug, title, category, summary, status) in enumerate(SERVICES, start=10):
            _, created = Service.objects.get_or_create(slug=slug, defaults={
                "title": title, "category": category, "summary": summary,
                "capability_status": status, "published": False, "sort_order": index,
            })
            self.stdout.write(("Created draft: " if created else "Already exists: ") + title)
        self.stdout.write(self.style.SUCCESS("Done. Review and publish in Django Admin after verifying scope."))
