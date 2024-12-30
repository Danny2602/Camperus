from rest_framework import serializers
from Microservicios.formularios.infrastructure.models import formulariodb

class FormularioSerializer(serializers.ModelSerializer):
    class Meta:
        model=formulariodb
        fields=['tipo','nombre','contenido','fecha']