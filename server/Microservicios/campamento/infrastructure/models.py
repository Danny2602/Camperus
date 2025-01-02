from django.db import models

class campamentodb(models.Model):
    nombre=models.CharField(max_length=50)
    ubicacion=models.TextField()
    fecha_inicio=models.DateField()
    fecha_fin=models.DateField()

class grupodb(models.Model):
    nombre=models.CharField(max_length=20)
    descripcion=models.CharField(max_length=200, blank=True, null=True)
