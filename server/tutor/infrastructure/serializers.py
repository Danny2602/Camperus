from rest_framework import serializers
from tutor.infrastructure.models import padresdb,emergenciadb
class PadreSerializer(serializers.ModelSerializer):
    
    class Meta:
        model=padresdb
        fields=['nombre','apellido','email','tlf']
    
class EmergenciaSerializer(serializers.ModelSerializer):
    class Meta:
        model=emergenciadb
        fields=['nombre','telefono','parentesco']