
from django.urls import path,include
from .views import CampistaView,CampamentoView
urlpatterns = [
    path("campista/", CampistaView.as_view(), name="campistacreate"),
    path("campamento/", CampamentoView.as_view(), name="Campamento-create")
]