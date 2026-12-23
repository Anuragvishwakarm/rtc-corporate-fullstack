from django.db import transaction
from rest_framework import serializers
from .models import Service, Inquiry, Job, Article, Industry, RFPRequest, InquiryActivity

class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = ["slug", "title", "summary", "detail", "category", "capability_status"]

class JobSerializer(serializers.ModelSerializer):
    class Meta:
        model = Job
        fields = ["id", "title", "location", "employment_type", "summary"]

class ArticleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Article
        fields = ["slug", "title", "excerpt", "body", "published_at"]

class InquirySerializer(serializers.ModelSerializer):
    website = serializers.CharField(required=False, allow_blank=True, write_only=True)

    class Meta:
        model = Inquiry
        fields = ["name", "email", "company", "country", "service", "message", "website"]

    def validate_website(self, value):
        if value:
            raise serializers.ValidationError("Invalid submission")
        return value

    def validate_message(self, value):
        if len(value.strip()) < 10:
            raise serializers.ValidationError("Please add at least 10 characters")
        return value.strip()



class IndustrySerializer(serializers.ModelSerializer):
    class Meta:
        model = Industry
        fields = ["slug", "name", "detail"]


class RFPSubmissionSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=100, trim_whitespace=True)
    email = serializers.EmailField()
    company = serializers.CharField(max_length=150, required=False, allow_blank=True)
    country = serializers.CharField(max_length=100, required=False, allow_blank=True)
    service = serializers.ChoiceField(choices=Inquiry.SERVICE_CHOICES)
    message = serializers.CharField(min_length=10, max_length=3000, trim_whitespace=True)
    project_title = serializers.CharField(max_length=180, trim_whitespace=True)
    estimated_volume = serializers.CharField(max_length=120, required=False, allow_blank=True)
    preferred_timeline = serializers.CharField(max_length=120, required=False, allow_blank=True)
    budget_range = serializers.CharField(max_length=80, required=False, allow_blank=True)
    website = serializers.CharField(required=False, allow_blank=True, write_only=True)

    def validate_website(self, value):
        if value:
            raise serializers.ValidationError("Invalid submission")
        return value

    @transaction.atomic
    def create(self, validated_data):
        data = dict(validated_data)
        data.pop("website", None)
        extra = {field: data.pop(field, "") for field in
                 ("project_title", "estimated_volume", "preferred_timeline", "budget_range")}
        inquiry = Inquiry.objects.create(**data)
        RFPRequest.objects.create(inquiry=inquiry, **extra)
        InquiryActivity.objects.create(inquiry=inquiry, action="rfp_submitted")
        return inquiry
