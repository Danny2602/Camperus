from django.db import models

class trabajadordb(models.Model):
    nombre = models.CharField(max_length=50)
    telefono = models.CharField(max_length=30)
    cargo = models.CharField(max_length=30)
    email = models.EmailField(unique=True,null=True,blank=True)
