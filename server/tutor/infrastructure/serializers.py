from rest_framework import serializers
from tutor.infrastructure.models import padresdb
class PadreSerializer(serializers.ModelSerializer):
    
    class Meta:
        model=padresdb
        fields=['nombre','apellido','email','tlf']