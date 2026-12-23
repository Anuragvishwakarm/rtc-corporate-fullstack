from rest_framework.decorators import api_view, permission_classes, throttle_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status, generics
from rest_framework.throttling import AnonRateThrottle
from .notifications import schedule_inquiry_email
from .models import Service, Job, Article, Industry
from .serializers import ServiceSerializer, JobSerializer, InquirySerializer, ArticleSerializer, IndustrySerializer, RFPSubmissionSerializer

class InquiryThrottle(AnonRateThrottle):
    scope = "inquiry"

@api_view(["GET"])
@permission_classes([AllowAny])
def health(request):
    return Response({"status": "ok", "service": "rtc-corporate-api"})

class ServiceList(generics.ListAPIView):
    queryset = Service.objects.filter(published=True)
    serializer_class = ServiceSerializer
    permission_classes = [AllowAny]

class JobList(generics.ListAPIView):
    queryset = Job.objects.filter(published=True).order_by("-created_at")
    serializer_class = JobSerializer
    permission_classes = [AllowAny]

class ArticleList(generics.ListAPIView):
    queryset = Article.objects.filter(published=True, published_at__isnull=False)
    serializer_class = ArticleSerializer
    permission_classes = [AllowAny]

class ArticleDetail(generics.RetrieveAPIView):
    queryset = Article.objects.filter(published=True, published_at__isnull=False)
    serializer_class = ArticleSerializer
    permission_classes = [AllowAny]
    lookup_field = "slug"

@api_view(["POST"])
@permission_classes([AllowAny])
@throttle_classes([InquiryThrottle])
def create_inquiry(request):
    serializer = InquirySerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    inquiry = serializer.save()
    schedule_inquiry_email(inquiry)
    return Response({"message": "Thank you. Your inquiry has been received."}, status=status.HTTP_201_CREATED)



class IndustryList(generics.ListAPIView):
    queryset = Industry.objects.filter(published=True)
    serializer_class = IndustrySerializer
    permission_classes = [AllowAny]


@api_view(["POST"])
@permission_classes([AllowAny])
@throttle_classes([InquiryThrottle])
def create_rfp(request):
    serializer = RFPSubmissionSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    inquiry = serializer.save()
    schedule_inquiry_email(inquiry, is_rfp=True)
    return Response({"message": "Your proposal request has been received."},
                    status=status.HTTP_201_CREATED)
