
from django.urls import path,include
from Microservicios.tutor.infrastructure.views import PadreView,VerifyPasswordView
urlpatterns = [
  path('padre/verify-password/', VerifyPasswordView.as_view(), name='verify-password'),
  path('padre/verify-password/<user_id>/', VerifyPasswordView.as_view(), name='verify-password'),
  path("padre/", PadreView.as_view(), name="padre-create"),
  path("padre/<id>/", PadreView.as_view(), name="padre-id-delete"),
]