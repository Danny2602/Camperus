from django.urls import path, include
from rest_framework.documentation import include_docs_urls
from rest_framework.permissions import AllowAny
from Microservicios.tutor.infrastructure.views import PadreView, VerifyPasswordView

urlpatterns = [
    # path('padre/docs/', include_docs_urls(
    #     title="Camperus API - Padres",
    #     description="API documentation for Camperus - Padres",
    #     permission_classes=[AllowAny]
    # )),
    path('padre/verify-password/', VerifyPasswordView.as_view(), name='verify-password'),
    path('padre/verify-password/<user_id>/', VerifyPasswordView.as_view(), name='verify-password'),
    path("padre/", PadreView.as_view(), name="padre-create"),
    path("padre/<id>/", PadreView.as_view(), name="padre-id-delete"),
]