
from django.urls import path,include
from Microservicios.campista.infrastructure.views import CampistaView,UpdateCampistaGroupView
urlpatterns = [
    path("campista/", CampistaView.as_view(), name="campista-create"),
    path("campista/<id>/", CampistaView.as_view(), name="campista-id-delete"),
    path("campista/padre/<padre_id>/", CampistaView.as_view(), name="campista-id-padre"),
    path("campista/grupo/<grupo_id>/", CampistaView.as_view(), name="campista-id-grupo"),
    path("campistaGroup/update-group/", UpdateCampistaGroupView.as_view(), name="campista-update-group"),
]