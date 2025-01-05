from rest_framework import serializers
from Microservicios.actividades.infrastructure.models import actividadesdb
class ActividadSerializer(serializers.ModelSerializer):
    class Meta:
        model=actividadesdb
        fields=['nombre','fecha','hora','lugar','descripcion', 'estado', 'asignado']

