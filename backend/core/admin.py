from django.contrib import admin
from django.db import transaction
from .models import Service, Inquiry, Job, Article, Industry, RFPRequest, InquiryActivity

@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ("title", "category", "capability_status", "published", "sort_order")
    list_filter = ("category", "capability_status", "published")
    prepopulated_fields = {"slug": ("title",)}

class RFPInline(admin.StackedInline):
    model = RFPRequest
    extra = 0
    max_num = 1
    can_delete = False
    fields = ("project_title", "estimated_volume", "preferred_timeline", "budget_range", "created_at")
    readonly_fields = fields


class ActivityInline(admin.TabularInline):
    model = InquiryActivity
    extra = 0
    can_delete = False
    fields = ("created_at", "actor", "action", "note")
    readonly_fields = fields
    show_change_link = False


@admin.register(Inquiry)
class InquiryAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "company", "service", "status", "assigned_to", "created_at")
    list_filter = ("service", "status", "created_at", "assigned_to")
    search_fields = ("name", "email", "company", "message")
    readonly_fields = ("name", "email", "company", "country", "service", "message", "created_at")
    fields = ("name", "email", "company", "country", "service", "message", "created_at", "status", "assigned_to")
    inlines = [RFPInline, ActivityInline]
    list_select_related = ("assigned_to",)

    def save_model(self, request, obj, form, change):
        old = None
        if change:
            old = Inquiry.objects.filter(pk=obj.pk).values("status", "assigned_to_id").first()
        with transaction.atomic():
            super().save_model(request, obj, form, change)
            if old:
                if old["status"] != obj.status:
                    InquiryActivity.objects.create(inquiry=obj, actor=request.user, action="status_changed",
                        note=f"Status changed: {old['status']} → {obj.status}")
                if old["assigned_to_id"] != obj.assigned_to_id:
                    InquiryActivity.objects.create(inquiry=obj, actor=request.user, action="assigned",
                        note="Lead assignment changed")


@admin.register(RFPRequest)
class RFPRequestAdmin(admin.ModelAdmin):
    list_display = ("project_title", "inquiry", "created_at")
    search_fields = ("project_title", "inquiry__email", "inquiry__company")
    readonly_fields = ("inquiry", "project_title", "estimated_volume", "preferred_timeline", "budget_range", "created_at")
    def has_add_permission(self, request):
        return False


@admin.register(InquiryActivity)
class InquiryActivityAdmin(admin.ModelAdmin):
    list_display = ("inquiry", "action", "actor", "created_at")
    readonly_fields = ("inquiry", "actor", "action", "note", "created_at")
    def has_add_permission(self, request):
        return False
    def has_change_permission(self, request, obj=None):
        return False
    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(Job)
class JobAdmin(admin.ModelAdmin):
    list_display = ("title", "location", "employment_type", "published")
    list_filter = ("published", "employment_type")

@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = ("title", "published", "published_at")
    list_filter = ("published",)
    prepopulated_fields = {"slug": ("title",)}



@admin.register(Industry)
class IndustryAdmin(admin.ModelAdmin):
    list_display = ("name", "published", "sort_order")
    list_filter = ("published",)
    search_fields = ("name",)
    prepopulated_fields = {"slug": ("name",)}
