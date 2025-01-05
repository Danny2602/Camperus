from django.db import models
class reglasdb(models.Model):
    nombre=models.CharField(max_length=100)
    descripcion=models.TextField()
    asignado=models.CharField(max_length=50)
    