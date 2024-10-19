from django.db import models
class campistadb(models.Model):
    nombre=models.CharField(max_length=100)
    fecha_nacimiento=models.DateField()
    edad=models.IntegerField()
    direccion=models.TextField()
    estado=models.CharField(max_length=20)

class campamentodb(models.Model):
    nombre=models.CharField(max_length=50)
    ubicacion=models.TextField()
    fecha_inicio=models.DateField()
    fecha_fin=models.DateField()
