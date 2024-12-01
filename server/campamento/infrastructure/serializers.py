from rest_framework import serializers
from campamento.infrastructure.models import campistadb,campamentodb
class CampistaSerializador(serializers.ModelSerializer):
    class Meta:
        model=campistadb
        fields=['nombre','fecha_nacimiento','edad','direccion','estado']
        
class CampamentoSerializador(serializers.ModelSerializer):
    class Meta:
        model=campamentodb
        fields=['nombre','ubicacion','fecha_inicio','fecha_fin']