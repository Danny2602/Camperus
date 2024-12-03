from rest_framework import serializers
from Microservicios.campamento.infrastructure.models import campamentodb
      
class CampamentoSerializador(serializers.ModelSerializer):
    class Meta:
        model=campamentodb
        fields=['nombre','ubicacion','fecha_inicio','fecha_fin']