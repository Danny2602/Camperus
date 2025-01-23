from django.urls import path
from Microservicios.notificacion.infrastructure.views import NotificacionView
urlpatterns = [
    path("notificacion/", NotificacionView.as_view(), name="notificacion-create"),
    path("notificacion/<email>/", NotificacionView.as_view(), name="notificacion-id_delete"),
    path("notificacion/enviado/<id>/", NotificacionView.as_view(), name="notificacion-enviado"),
]
