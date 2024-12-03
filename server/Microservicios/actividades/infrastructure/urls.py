from django.urls import path
from Microservicios.actividades.infrastructure.views import ActividadView
urlpatterns = [
    path("actividad/", ActividadView.as_view(), name="actividad-create"),
   
]
