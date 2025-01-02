from rest_framework import serializers
from Microservicios.campista.infrastructure.models import campistadb
class CampistaSerializer(serializers.ModelSerializer):
    imagen = serializers.ImageField(write_only=True, required=False)
    class Meta:
        model=campistadb
        fields = ['id', 'nombre', 'fecha_nacimiento', 'edad', 'direccion', 'estado', 'padre_id', 'imagen', 'imagen_url', 'grupo_id']
        
