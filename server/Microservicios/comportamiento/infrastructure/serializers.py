from rest_framework import serializers
from Microservicios.comportamiento.infrastructure.models import emergenciadb

class EmergenciaSerializer(serializers.ModelSerializer):
    class Meta:
        model=emergenciadb
        fields=['nombre','telefono','parentesco']