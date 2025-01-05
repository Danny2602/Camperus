from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    ROLES = (
        ('administrador', 'Administrador'),
        ('padre', 'Padre'),
        ('trabajador', 'Trabajador'),
        # Agrega más roles según sea necesario
    )
    role = models.CharField(max_length=20, choices=ROLES, default='padre')

    groups = models.ManyToManyField(
        'auth.Group',
        related_name='auth_infrastructure_user_set',  # Cambia el related_name para evitar conflictos
        blank=True,
        help_text='The groups this user belongs to. A user will get all permissions granted to each of their groups.',
        verbose_name='groups',
    )
    user_permissions = models.ManyToManyField(
        'auth.Permission',
        related_name='auth_infrastructure_user_set',  # Cambia el related_name para evitar conflictos
        blank=True,
        help_text='Specific permissions for this user.',
        verbose_name='user permissions',
    )

    def save(self, *args, **kwargs):
        if self.is_superuser:
            self.role = 'administrador'
        super(User, self).save(*args, **kwargs)

    def __str__(self):
        return self.username