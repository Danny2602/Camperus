
from django.urls import path,include
from .views import CampistaView,CampamentoView
urlpatterns = [
    path("campista/", CampistaView.as_view(), name="campista-create"),
    path("campista/<id>/", CampistaView.as_view(), name="campista-id-delete"),

    path("campamento/", CampamentoView.as_view(), name="campamento-create"),
    path("campamento/<id>/", CampamentoView.as_view(), name="campamento-id-delete"),
]