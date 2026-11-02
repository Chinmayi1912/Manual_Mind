from django.contrib import admin

from .models import (
    Machine,
    Manual,
    QuestionHistory,
    SourceReference,
    UserProfile,
)


@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ("user", "role")
    list_filter = ("role",)


@admin.register(Machine)
class MachineAdmin(admin.ModelAdmin):
    list_display = ("machine_id", "model", "name")
    search_fields = ("machine_id", "model", "name")


@admin.register(Manual)
class ManualAdmin(admin.ModelAdmin):
    list_display = (
        "document_id",
        "machine",
        "revision",
        "index_status",
        "uploaded_at",
    )
    list_filter = ("index_status", "revision")
    search_fields = ("document_id", "machine__machine_id")


@admin.register(QuestionHistory)
class QuestionHistoryAdmin(admin.ModelAdmin):
    list_display = ("user", "machine", "status", "created_at")
    list_filter = ("status", "created_at")
    search_fields = ("question", "answer", "user__username")


@admin.register(SourceReference)
class SourceReferenceAdmin(admin.ModelAdmin):
    list_display = (
        "question",
        "manual",
        "revision",
        "page_number",
    )
    search_fields = ("manual__document_id", "supporting_passage")
