from django.urls import path
from auth.infrastructure.views import RegistroView,LoginView
urlpatterns = [
    path("user/", RegistroView.as_view(), name="auth-user"),
    path('auth/',LoginView.as_view(),name='auth')
]

