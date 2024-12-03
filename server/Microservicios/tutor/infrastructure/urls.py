
from django.urls import path,include
from Microservicios.tutor.infrastructure.views import PadreView
urlpatterns = [
  path("padre/", PadreView.as_view(), name="padre-create"),
  path("padre/<id>/", PadreView.as_view(), name="padre-id-delete")
]