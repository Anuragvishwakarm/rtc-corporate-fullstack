from django.urls import path
from .views import health, ServiceList, JobList, ArticleList, ArticleDetail, IndustryList, create_inquiry, create_rfp

urlpatterns = [
    path("health/", health),
    path("services/", ServiceList.as_view()),
    path("jobs/", JobList.as_view()),
    path("industries/", IndustryList.as_view()),
    path("articles/", ArticleList.as_view()),
    path("articles/<slug:slug>/", ArticleDetail.as_view()),
    path("inquiries/", create_inquiry),
    path("rfp/", create_rfp),
]

