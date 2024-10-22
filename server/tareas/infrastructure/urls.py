from django.urls import path
from .views import ActividadView,GrupoView
urlpatterns = [
    path("actividad/", ActividadView.as_view(), name="actividad-create"),
    path("grupo/", GrupoView.as_view(), name="grupo-create"),
]
