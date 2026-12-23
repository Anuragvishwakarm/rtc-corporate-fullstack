"""Staff-only business metrics using the existing Django admin login."""
from datetime import timedelta
from django.contrib.admin.views.decorators import staff_member_required
from django.core.exceptions import PermissionDenied
from django.db.models import Count
from django.shortcuts import render
from django.utils import timezone
from .models import Inquiry, RFPRequest
from django.conf import settings

@staff_member_required(login_url="/admin/login/")
def dashboard(request):
    # Staff is NOT sufficient to view client PII. Require specific model permission.
    if not request.user.has_perm("core.view_inquiry"):
        raise PermissionDenied("Inquiry reporting permission required")
    period = request.GET.get("period", "30")
    if period not in {"7", "30", "90", "all"}:
        period = "30"
    qs = Inquiry.objects.all()
    if period != "all":
        qs = qs.filter(created_at__gte=timezone.now() - timedelta(days=int(period)))
    total = qs.count()
    status_counts = {r["status"]: r["count"] for r in qs.values("status").annotate(count=Count("pk"))}
    services = list(qs.values("service").annotate(count=Count("pk")).order_by("-count", "service"))
    countries = list(qs.exclude(country="").values("country").annotate(count=Count("pk")).order_by("-count", "country")[:10])
    for row in services:
        row["percent"] = round(row["count"] / total * 100) if total else 0
    for row in countries:
        row["percent"] = round(row["count"] / total * 100) if total else 0
    # No raw emails or messages in dashboard aggregate lists.
    context = {
        "title": "RTC Business Dashboard", "period": period, "total": total,
        "new_count": status_counts.get("new", 0),
        "qualified_count": status_counts.get("qualified", 0),
        "proposal_count": status_counts.get("proposal_sent", 0),
        "won_count": status_counts.get("won", 0),
        "rfp_count": RFPRequest.objects.filter(inquiry__in=qs).count(),
        "services": services, "countries": countries,
        "status_counts": sorted(status_counts.items()),
        "email_enabled": bool(getattr(settings, "RTC_NOTIFICATION_EMAIL", "")),
    }
    return render(request, "admin/rtc_dashboard.html", context)
