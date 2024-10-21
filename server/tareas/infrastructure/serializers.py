from rest_framework import serializers
from tareas.infrastructure.models import actividadesdb
class ActividadSerializer(serializers.ModelSerializer):
    class Meta:
        model=actividadesdb
        fields=['nombre','fecha','hora','lugar','descripcion']