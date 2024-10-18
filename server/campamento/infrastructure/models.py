from django.db import models
class campistadb(models.Model):
    nombre=models.CharField(max_length=100)
    fecha_nacimiento=models.DateField()
    edad=models.IntegerField()
    direccion=models.TextField()
    estado=models.CharField(max_length=20)
