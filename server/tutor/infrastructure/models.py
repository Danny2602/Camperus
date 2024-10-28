from django.db import models
from django.contrib.auth.models import User

class padresdb(models.Model):
    nombre = models.CharField(max_length=100)
    apellido = models.CharField(max_length=100)
    tlf= models.CharField(max_length=15)
    email = models.EmailField()
    user = models.ForeignKey(User, on_delete=models.CASCADE) 

class emergenciadb(models.Model):
    nombre=models.CharField(max_length=30)
    telefono=models.CharField(max_length=10)
    parentesco=models.CharField(max_length=30)