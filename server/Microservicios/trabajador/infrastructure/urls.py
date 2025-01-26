from django.urls import path,include
from Microservicios.trabajador.infrastructure.views import TrabajadorView,VerifyPasswordView

urlpatterns = [
    path('trabajador/verify-password/', VerifyPasswordView.as_view(), name='verify-password'),
    path('trabajador/verify-password/<user_id>/', VerifyPasswordView.as_view(), name='verify-password'),
    path("trabajador/", TrabajadorView.as_view(), name="trabajador-create"),
    path("trabajador/<id>/", TrabajadorView.as_view(), name="trabajador-id-delete"),
    path("trabajador/grupos/<trabajador_id>/", TrabajadorView.as_view(), name="trabajador-grupos"),
]
