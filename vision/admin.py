from django.contrib import admin
from .models import VisionImage


@admin.register(VisionImage)
class VisionImageAdmin(admin.ModelAdmin):
    list_display = ('id', 'predicted_class', 'confidence', 'uploaded_at')
    list_filter = ('uploaded_at',)
    search_fields = ('predicted_class',)