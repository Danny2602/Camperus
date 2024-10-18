
from django.urls import path,include
from .views import CampistaView
urlpatterns = [
  path("campista/", CampistaView.as_view(), name="campistacreate")
]