from django.contrib import admin
from django.urls import path
from django.conf import settings
from django.conf.urls.static import static
from core import views
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/vision/', include('vision.urls')),

    path('', views.home, name='home'),

    path('register/', views.register, name='register'),
    path('login/', views.user_login, name='user_login'),
    path('logout/', views.user_logout, name='user_logout'),

    path('api/ask-gemini/', views.ask_gemini, name='ask_gemini'),
    path('api/drf-test/', views.drf_test, name='drf_test'),
]

if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT
    )