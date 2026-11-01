import json
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from django.http import JsonResponse
from django.shortcuts import render, redirect
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth import login, logout
from django.contrib.auth.decorators import login_required
from django.contrib.auth.forms import UserCreationForm, AuthenticationForm

from core.rag_utils import create_rag_answer


def register(request):
    if request.method == "POST":
        form = UserCreationForm(request.POST)

        if form.is_valid():
            user = form.save()
            login(request, user)
            return redirect("home")
    else:
        form = UserCreationForm()

    return render(request, "core/register.html", {"form": form})


def user_login(request):
    if request.method == "POST":
        form = AuthenticationForm(request, data=request.POST)

        if form.is_valid():
            login(request, form.get_user())
            return redirect("home")
    else:
        form = AuthenticationForm()

    return render(request, "core/login.html", {"form": form})


def user_logout(request):
    if request.method == "POST":
        logout(request)
        return redirect("user_login")

    return JsonResponse(
        {"error": "Only POST requests are allowed"},
        status=405
    )


@login_required
def home(request):
    return render(request, "core/index.html")


@login_required
@csrf_exempt
def ask_gemini(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
            question = data.get("question", "").strip()

            if not question:
                return JsonResponse(
                    {"error": "Please enter a question"},
                    status=400
                )

            answer = create_rag_answer(question)

            return JsonResponse({"answer": answer})

        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)

    return JsonResponse(
        {"error": "Only POST requests are allowed"},
        status=405
    )
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def drf_test(request):

    return Response({
        "status": "success",
        "message": "Django REST Framework is working!",
        "username": request.user.username
    })