from django.urls import path
from Microservicios.reglas.infrastructure.views import ReglaView
urlpatterns = [
    path('regla/', ReglaView.as_view(), name='regla-create'),
    path('regla/<id>/', ReglaView.as_view(), name='regla-id_delete'),
]
