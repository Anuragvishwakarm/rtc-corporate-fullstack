"""Optional email notifications; never block successful database writes."""
import logging
from django.conf import settings
from django.core.mail import send_mail
from django.db import transaction

logger = logging.getLogger(__name__)

def schedule_inquiry_email(inquiry, is_rfp=False):
    recipient = getattr(settings, "RTC_NOTIFICATION_EMAIL", "")
    if not recipient:
        return
    inquiry_id = inquiry.pk
    kind = "RFP" if is_rfp else "Inquiry"
    def send_notification():
        try:
            # Avoid including client message or unnecessary personal details in email.
            send_mail(
                subject=f"RTC new {kind} #{inquiry_id}",
                message=(f"New {kind} received. Lead ID: {inquiry_id}. "
                         f"Log into the RTC Django Admin to review it."),
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[recipient],
                fail_silently=False,
            )
        except Exception:
            logger.exception("RTC notification failed for lead ID %s", inquiry_id)
    transaction.on_commit(send_notification)
