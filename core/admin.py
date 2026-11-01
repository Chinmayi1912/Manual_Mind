from django.contrib import admin
from .models import Document
from .tasks import process_document


@admin.register(Document)
class DocumentAdmin(admin.ModelAdmin):

    list_display = ('title', 'uploaded_at')

    def save_model(self, request, obj, form, change):
        super().save_model(request, obj, form, change)

        if not change:
            process_document.delay(obj.id)