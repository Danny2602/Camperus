# tutor/infrastructure/serializers.py
from rest_framework import serializers
from tutor.infrastructure.models import PadreDB,EmergenciaDB

class PadreSerializer(serializers.ModelSerializer):
    class Meta:
        model = PadreDB
        fields = ['id', 'nombre', 'apellido', 'telefono', 'correo', 'familiar']  # Agrega los campos que necesitas

class EmergenciaSerializer(serializers.ModelSerializer):
    class Meta:
        model = EmergenciaDB
        fields = ['id', 'nombreContact' ,'numeroContact','parentesco']