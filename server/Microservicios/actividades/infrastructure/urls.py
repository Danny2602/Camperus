from django.urls import path
from Microservicios.actividades.infrastructure.views import ActividadView
urlpatterns = [
    path("actividad/", ActividadView.as_view(), name="actividad-create"),
    path("actividad/<id>/", ActividadView.as_view(), name="actividad-id_delete"),
    path("actividad/grupo/<grupo_id>/", ActividadView.as_view(), name="actividad-id_delete"),
]
