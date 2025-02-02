from django.db import models
from django.conf import settings

class trabajadordb(models.Model):
    nombre = models.CharField(max_length=50)
    telefono = models.CharField(max_length=30)
    cargo = models.CharField(max_length=30)
    email = models.EmailField(unique=True, null=True, blank=True)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE,null=True,blank=True) 
    estado = models.CharField(max_length=100, null=True, choices=[('ACTIVO', 'ACTIVO'), ('INACTIVO', 'INACTIVO')], default='activo')
    fecha_acceso = models.DateTimeField(auto_now_add=True)  # Fecha de creación
    fecha_actualizacion = models.DateTimeField(auto_now=True)  # Fecha de última actualización