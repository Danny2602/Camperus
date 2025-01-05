from django.db import models

class formulariodb(models.Model):
    nombre = models.CharField(max_length=100)
    contenido = models.TextField()
    fecha = models.DateField()
    tipo = models.CharField(max_length=100)
    