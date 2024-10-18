from rest_framework import serializers
from campamento.infrastructure.models import campistadb
class CampamentoSerializador(serializers.ModelSerializer):
    class Meta:
        model=campistadb
        fields=['nombre','fecha_nacimiento','edad','direccion','estado']