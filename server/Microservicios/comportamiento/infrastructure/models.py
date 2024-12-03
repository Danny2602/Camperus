from django.db import models
from django.contrib.auth.models import User


class emergenciadb(models.Model):
    nombre=models.CharField(max_length=30)
    telefono=models.CharField(max_length=10)
    parentesco=models.CharField(max_length=30)