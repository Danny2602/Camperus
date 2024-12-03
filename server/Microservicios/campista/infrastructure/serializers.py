from rest_framework import serializers
from Microservicios.campista.infrastructure.models import campistadb
class CampistaSerializador(serializers.ModelSerializer):
    class Meta:
        model=campistadb
        fields=['nombre','fecha_nacimiento','edad','direccion','estado']
        
