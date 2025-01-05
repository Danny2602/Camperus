from django.db import models
from Microservicios.campamento.infrastructure.models import grupodb
class actividadesdb(models.Model):
    nombre=models.CharField(max_length=100)
    fecha=models.DateField()
    hora=models.TimeField()
    lugar=models.CharField(max_length=50)
    descripcion=models.TextField()
    grupo = models.ForeignKey(grupodb, on_delete=models.CASCADE, related_name='actividades', null=True, blank=True)

