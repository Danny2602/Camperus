# tutor/infrastructure/models/padre_db.py
from django.db import models

class PadreDB(models.Model):
    nombre = models.CharField(max_length=100)
    apellido = models.CharField(max_length=100)
    telefono = models.CharField(max_length=15)
    correo = models.EmailField()
    familiar=models.CharField(max_length=100,null=True)

    def __str__(self):
        return f"{self.nombre} {self.apellido} ({self.telefono}, {self.correo})"

class EmergenciaDB(models.Model):
    nombreContact=models.CharField(max_length=100)
    numeroContact=models.CharField(max_length=100)
    parentesco=models.CharField(max_length=100)
    
    def __str__(self):
        return f"{self.nombreContact} {self.numeroContact} ({self.parentesco})"