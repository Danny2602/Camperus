from rest_framework import serializers
from Microservicios.tutor.infrastructure.models import padresdb
class PadreSerializer(serializers.ModelSerializer):
    
    class Meta:
        model=padresdb
        fields=['nombre','apellido','email','tlf']
