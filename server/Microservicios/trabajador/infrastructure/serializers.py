from rest_framework import serializers
from Microservicios.trabajador.infrastructure.models import trabajadordb

class TrabajadorSerializer(serializers.ModelSerializer):
    class Meta:
        model = trabajadordb
        fields = ['id', 'nombre', 'telefono', 'cargo', 'email', 'user']