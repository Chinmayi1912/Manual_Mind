from django.contrib.auth.models import User
from django.core.files.uploadedfile import SimpleUploadedFile

from rest_framework import status
from rest_framework.test import APITestCase

from .models import Machine, Manual, UserProfile


class ManualUploadPermissionTests(APITestCase):
    def setUp(self):
        self.engineer = User.objects.create_user(
            username="test_engineer",
            password="EngineerTest!2026",
        )
        UserProfile.objects.create(
            user=self.engineer,
            role=UserProfile.Role.ENGINEER,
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
