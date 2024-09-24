from django.urls import path
from tutor.infrastructure.views import PadreView, EmergenciaView

urlpatterns = [
    path('padres/', PadreView.as_view(), name='padre-list-create'),
    path('emergencia/',EmergenciaView.as_view(),name='emergencia-list-create'),
    path('emergencia/<id>/', EmergenciaView.as_view(), name='emergencia-update'),  # Ruta para actualizar
]

