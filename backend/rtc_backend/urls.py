from django.contrib import admin
from django.urls import path, include
from core.admin_dashboard import dashboard

urlpatterns = [
    path("admin/rtc-dashboard/", dashboard, name="rtc-business-dashboard"),
    path("admin/", admin.site.urls),
    path("api/", include("core.urls")),
]
