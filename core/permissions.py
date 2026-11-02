from rest_framework.permissions import BasePermission

from .models import UserProfile


class HasRole(BasePermission):
    required_role = None

    def has_permission(self, request, view):
        user = request.user

        if not user or not user.is_authenticated:
            return False

        if user.is_superuser:
            return True

        try:
            return user.profile.role == self.required_role
        except UserProfile.DoesNotExist:
            return False


class IsAdministrator(HasRole):
    required_role = UserProfile.Role.ADMIN


class IsEngineer(HasRole):
    required_role = UserProfile.Role.ENGINEER


class IsSupervisor(HasRole):
    required_role = UserProfile.Role.SUPERVISOR