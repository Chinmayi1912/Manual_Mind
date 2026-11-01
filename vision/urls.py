from django.urls import path
from .views import VisionImageUploadView

urlpatterns = [
    path('upload/', VisionImageUploadView.as_view(), name='vision-upload'),
]