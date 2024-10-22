from rest_framework import serializers
from tareas.infrastructure.models import actividadesdb,grupodb
class ActividadSerializer(serializers.ModelSerializer):
    class Meta:
        model=actividadesdb
        fields=['nombre','fecha','hora','lugar','descripcion']

class GrupoSerializer(serializers.ModelSerializer):
    class Meta:
        model=grupodb
        fields=['nombre']