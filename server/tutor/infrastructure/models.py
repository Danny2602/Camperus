from django.db import models

class padresdb(models.Model):
    nombre = models.CharField(max_length=100)
    apellido = models.CharField(max_length=100)
    tlf= models.CharField(max_length=15)
    email = models.EmailField()
