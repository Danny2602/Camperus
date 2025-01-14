from rest_framework import serializers
from Microservicios.campamento.infrastructure.models import campamentodb,grupodb
      
class CampamentoSerializer(serializers.ModelSerializer):
    class Meta:
        model=campamentodb
        fields=['nombre','ubicacion','fecha_inicio','fecha_fin']
    
    
class GrupoSerializer(serializers.ModelSerializer):
    class Meta:
        model=grupodb
        fields=['id','nombre','descripcion','trabajador_id']