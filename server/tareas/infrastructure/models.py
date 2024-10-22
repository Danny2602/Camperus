from django.db import models
class actividadesdb(models.Model):
    nombre=models.CharField(max_length=100)
    fecha=models.DateField()
    hora=models.TimeField()
    lugar=models.CharField(max_length=50)
    descripcion=models.TextField()

class grupodb(models.Model):
    nombre=models.CharField(max_length=20)