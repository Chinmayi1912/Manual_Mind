from django.contrib.auth.models import User
from django.core.files.uploadedfile import SimpleUploadedFile

from rest_framework import status
from rest_framework.test import APITestCase

from .models import Machine, Manual, QuestionHistory, UserProfile


class BackendAPITests(APITestCase):
    def setUp(self):
        self.engineer = User.objects.create_user(
            username="test_engineer",
            password="EngineerTest!2026",
        )
        UserProfile.objects.create(
            user=self.engineer,
            role=UserProfile.Role.ENGINEER,
        )

        self.supervisor = User.objects.create_user(
            username="test_supervisor",
            password="SupervisorTest!2026",
        )
        UserProfile.objects.create(
            user=self.supervisor,
            role=UserProfile.Role.SUPERVISOR,
        )

        self.machine = Machine.objects.create(
            machine_id="M-HP200",
            model="HP-200",
            name="HP-200",
        )

    def test_engineer_cannot_upload_manual(self):
        self.client.force_authenticate(user=self.engineer)

        pdf = SimpleUploadedFile(
            "test_manual.pdf",
            b"%PDF-test-content",
            content_type="application/pdf",
        )

        response = self.client.post(
            "/api/manuals/",
            {
                "machine_id": self.machine.machine_id,
                "document_id": "TEST-DOC-01",
                "revision": "1.0",
                "file": pdf,
            },
            format="multipart",
        )

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)
        self.assertEqual(Manual.objects.count(), 0)

    def test_engineer_can_ask_question(self):
        self.client.force_authenticate(user=self.engineer)

        response = self.client.post(
            "/api/questions/",
            {
                "machine_id": self.machine.machine_id,
                "question": "What is the normal operating pressure range?",
            },
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(
            response.data["status"],
            QuestionHistory.Status.INSUFFICIENT_EVIDENCE,
        )
        self.assertEqual(QuestionHistory.objects.count(), 1)

    def test_engineer_can_view_own_history(self):
        QuestionHistory.objects.create(
            user=self.engineer,
            machine=self.machine,
            question="Test question",
            answer="Test answer",
            status=QuestionHistory.Status.INSUFFICIENT_EVIDENCE,
        )

        self.client.force_authenticate(user=self.engineer)

        response = self.client.get("/api/history/me/")

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_supervisor_can_view_question_log(self):
        self.client.force_authenticate(user=self.supervisor)

        response = self.client.get("/api/supervisor/questions/")

        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_engineer_cannot_view_supervisor_log(self):
        self.client.force_authenticate(user=self.engineer)

        response = self.client.get("/api/supervisor/questions/")

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)
