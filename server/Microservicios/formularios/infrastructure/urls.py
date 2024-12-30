from django.urls import path
from Microservicios.formularios.infrastructure.views import FormularioView
urlpatterns = [
    path("formulario/", FormularioView.as_view(), name="formulario-create"),
    path("formulario/<id>/", FormularioView.as_view(), name="formulario-id_delete"),
]
