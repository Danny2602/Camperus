from rest_framework import serializers
from Microservicios.reglas.infrastructure.models import reglasdb
class ReglaSerializer(serializers.ModelSerializer):
    class Meta:
        model=reglasdb
        fields=['id','nombre','descripcion','asignado']