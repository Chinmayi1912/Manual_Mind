from django.contrib.auth import authenticate, login
from django.contrib.auth.models import User
from django.shortcuts import get_object_or_404

from rest_framework import status
from rest_framework.authentication import BasicAuthentication, SessionAuthentication
from rest_framework.parsers import FormParser, MultiPartParser, JSONParser
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Machine, QuestionHistory, UserProfile
from .permissions import IsAdministrator, IsEngineer, IsSupervisor
from .serializers import (
    MachineSerializer,
    ManualUploadSerializer,
    QuestionHistorySerializer,
)


class LoginView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        username = request.data.get("username")
        password = request.data.get("password")

        user = authenticate(
            request,
            username=username,
            password=password,
        )

        if user is None:
            return Response(
                {"detail": "Invalid username or password."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        login(request, user)

        if user.is_superuser:
            role = "ADMIN"
        else:
            try:
                role = user.profile.role
            except UserProfile.DoesNotExist:
                role = None

        return Response(
            {
                "username": user.username,
                "role": role,
            }
        )


class MachineListView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        machines = Machine.objects.all().order_by("machine_id")
        return Response(MachineSerializer(machines, many=True).data)


class ManualUploadView(APIView):
    permission_classes = [IsAdministrator]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request):
        serializer = ManualUploadSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        manual = serializer.save()

        return Response(
            ManualUploadSerializer(manual).data,
            status=status.HTTP_201_CREATED,
        )


class QuestionCreateView(APIView):
    permission_classes = [IsEngineer]
    parser_classes = [JSONParser]

    def post(self, request):
        machine_id = request.data.get("machine_id")
        question = request.data.get("question")

        if not machine_id or not question:
            return Response(
                {"detail": "machine_id and question are required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        machine = get_object_or_404(
            Machine,
            machine_id=machine_id,
        )

        answer = (
            "The available manuals do not contain enough information "
            "to answer this question."
        )

        history = QuestionHistory.objects.create(
            user=request.user,
            machine=machine,
            question=question,
            answer=answer,
            status=QuestionHistory.Status.INSUFFICIENT_EVIDENCE,
        )

        return Response(
            {
                "status": history.status,
                "answer": history.answer,
                "sources": [],
            },
            status=status.HTTP_201_CREATED,
        )


class MyHistoryView(APIView):
    permission_classes = [IsEngineer]

    def get(self, request):
        history = (
            QuestionHistory.objects.filter(user=request.user)
            .select_related("machine")
            .prefetch_related("sources__manual")
            .order_by("-created_at")
        )
        return Response(QuestionHistorySerializer(history, many=True).data)


class SupervisorQuestionsView(APIView):
    permission_classes = [IsSupervisor]

    def get(self, request):
        history = (
            QuestionHistory.objects.all()
            .select_related("user", "machine")
            .prefetch_related("sources__manual")
            .order_by("-created_at")
        )
        return Response(QuestionHistorySerializer(history, many=True).data)
