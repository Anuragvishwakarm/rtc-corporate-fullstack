from django.core.management.base import BaseCommand
from core.models import Service

DATA = [
    ("knowledge-process-outsourcing", "Knowledge Process Outsourcing", "Research, analysis, information review and business reporting support.", "kpo"),
    ("transaction-processing", "Transaction Processing", "Document validation, invoice workflows, reconciliation and exception handling.", "transaction"),
    ("agentic-ai-automation", "Agentic AI & Automation", "Proposed human-supervised classification, orchestration and workflow automation services.", "ai"),
]

class Command(BaseCommand):
    help = "Create or update illustrative RTC service records"

    def handle(self, *args, **options):
        for position, (slug, title, summary, category) in enumerate(DATA):
            Service.objects.get_or_create(slug=slug, defaults={"title": title, "summary": summary, "category": category, "sort_order": position, "published": False, "capability_status": "concept" if category == "ai" else "planned"})
        self.stdout.write(self.style.SUCCESS("Illustrative seed records ensured (existing admin edits preserved)"))

