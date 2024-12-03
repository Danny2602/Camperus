
from django.urls import path,include
from Microservicios.campamento.infrastructure.views import CampamentoView
urlpatterns = [

    path("campamento/", CampamentoView.as_view(), name="campamento-create"),
    path("campamento/<id>/", CampamentoView.as_view(), name="campamento-id-delete"),
]