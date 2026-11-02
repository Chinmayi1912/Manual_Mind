from django.urls import path

from .views import (
    LoginView,
    MachineListView,
    ManualUploadView,
    MyHistoryView,
    QuestionCreateView,
    SupervisorQuestionsView,
)

urlpatterns = [
    path("login/", LoginView.as_view(), name="login"),
    path("machines/", MachineListView.as_view(), name="machines"),
    path("manuals/", ManualUploadView.as_view(), name="manual-upload"),
    path("questions/", QuestionCreateView.as_view(), name="questions"),
    path("history/me/", MyHistoryView.as_view(), name="my-history"),
    path(
        "supervisor/questions/",
        SupervisorQuestionsView.as_view(),
        name="supervisor-questions",
    ),
]