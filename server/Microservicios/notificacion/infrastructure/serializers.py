from rest_framework import serializers
from Microservicios.notificacion.infrastructure.models import notificaciondb

class NotificacionSerializer(serializers.ModelSerializer):
    class Meta:
        model=notificaciondb
        fields=['id','destinatario','asunto','descripcion','fecha','enviado_por']