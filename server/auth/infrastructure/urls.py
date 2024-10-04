from django.urls import path
from auth.infrastructure.views import RegistroView
urlpatterns = [
    path("user/", RegistroView.as_view(), name="auth-user")
]

