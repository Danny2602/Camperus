from django.db import models
from Microservicios.tutor.infrastructure.models import padresdb
class campistadb(models.Model):
    nombre=models.CharField(max_length=100)
    fecha_nacimiento=models.DateField()
    edad=models.IntegerField()
    direccion=models.TextField()
    estado=models.CharField(max_length=20)
    padre = models.ForeignKey(padresdb, on_delete=models.CASCADE, null=True)
