from django.db import models
class notificaciondb(models.Model):
    destinatario=models.CharField(max_length=100)
    asunto=models.CharField(max_length=100)
    descripcion=models.TextField()
    fecha=models.DateField()
    
    