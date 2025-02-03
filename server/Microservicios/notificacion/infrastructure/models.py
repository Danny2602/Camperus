from django.db import models
from django.conf import settings

class notificaciondb(models.Model):
    destinatario = models.EmailField(null=True, blank=True)
    asunto=models.CharField(max_length=100)
    descripcion=models.TextField()
    fecha=models.DateField()
    enviado_por = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE,null=True,blank=True)
    hora_creacion = models.TimeField(auto_now_add=True)  # Campo para almacenar la hora de creación
