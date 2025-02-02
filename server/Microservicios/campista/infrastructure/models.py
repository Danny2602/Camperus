from django.db import models
from Microservicios.tutor.infrastructure.models import padresdb
from Microservicios.campamento.infrastructure.models import grupodb
class campistadb(models.Model):
    nombre=models.CharField(max_length=100)
    fecha_nacimiento=models.DateField()
    edad=models.IntegerField()
    direccion=models.TextField()
    estado=models.CharField(max_length=20)
    padre = models.ForeignKey(padresdb, on_delete=models.PROTECT, null=True)
    imagen_url = models.URLField(max_length=200, null=True, blank=True)  # Nuevo campo para la URL de la imagen
    grupo=models.ForeignKey(grupodb, on_delete=models.PROTECT,null=True,blank=True)