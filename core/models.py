from django.conf import settings
from django.core.validators import MinValueValidator
from django.db import models


class UserProfile(models.Model):
    class Role(models.TextChoices):
        ADMIN = "ADMIN", "Administrator"
        ENGINEER = "ENGINEER", "Engineer"
        SUPERVISOR = "SUPERVISOR", "Supervisor"

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="profile",
    )
    role = models.CharField(
        max_length=20,
        choices=Role.choices,
        default=Role.ENGINEER,
    )

    def __str__(self):
        return f"{self.user.username} - {self.role}"


class Machine(models.Model):
    machine_id = models.CharField(max_length=50, unique=True)
    model = models.CharField(max_length=100)
    name = models.CharField(max_length=200)

    def __str__(self):
        return f"{self.machine_id} - {self.model}"


class Manual(models.Model):
    class IndexStatus(models.TextChoices):
        PENDING = "PENDING", "Pending"
        INDEXED = "INDEXED", "Indexed"
        FAILED = "FAILED", "Failed"

    machine = models.ForeignKey(
        Machine,
        on_delete=models.CASCADE,
        related_name="manuals",
    )
    document_id = models.CharField(max_length=100, unique=True)
    revision = models.CharField(max_length=50)
    file = models.FileField(upload_to="manuals/")
    index_status = models.CharField(
        max_length=20,
        choices=IndexStatus.choices,
        default=IndexStatus.PENDING,
    )
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.document_id} - {self.revision}"


class QuestionHistory(models.Model):
    class Status(models.TextChoices):
        ANSWERED = "ANSWERED", "Answered"
        INSUFFICIENT_EVIDENCE = (
            "INSUFFICIENT_EVIDENCE",
            "Insufficient evidence",
        )
        GENERATION_UNAVAILABLE = (
            "GENERATION_UNAVAILABLE",
            "Generation unavailable",
        )

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="question_history",
    )
    machine = models.ForeignKey(
        Machine,
        on_delete=models.CASCADE,
        related_name="question_history",
    )
    question = models.TextField()
    answer = models.TextField()
    status = models.CharField(max_length=30, choices=Status.choices)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.machine.machine_id}"

class SourceReference(models.Model):
    question = models.ForeignKey(
        QuestionHistory,
        on_delete=models.CASCADE,
        related_name="sources",
    )
    manual = models.ForeignKey(
        Manual,
        on_delete=models.CASCADE,
        related_name="source_references",
    )
    revision = models.CharField(max_length=50)
    page_number = models.PositiveIntegerField(
        validators=[MinValueValidator(1)]
    )
    supporting_passage = models.TextField()
    source_url = models.URLField(max_length=500, blank=True)

    def __str__(self):
        return f"{self.manual.document_id} - page {self.page_number}"