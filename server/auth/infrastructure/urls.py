from django.urls import path
from auth.infrastructure.views import RegistroView, LoginView, CustomTokenObtainPairView, CustomTokenRefreshView

urlpatterns = [
    path("user/", RegistroView.as_view(), name="auth-user"),
    path('auth/', LoginView.as_view(), name='auth'),
    path('token/', CustomTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', CustomTokenRefreshView.as_view(), name='token_refresh'),
]
