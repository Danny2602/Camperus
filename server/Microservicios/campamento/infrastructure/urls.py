
from django.urls import path,include
from Microservicios.campamento.infrastructure.views import CampamentoView,GrupoView
urlpatterns = [

    path("campamento/", CampamentoView.as_view(), name="campamento-create"),
    path("campamento/<id>/", CampamentoView.as_view(), name="campamento-id-delete"),

    path("grupo/", GrupoView.as_view(), name="grupo-create"),
    path("grupo/<id>/",  GrupoView.as_view(), name="grupo-id-delete"),
]