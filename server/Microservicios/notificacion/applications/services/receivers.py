from django.dispatch import receiver
from auth.infrastructure.signals import email_updated
from Microservicios.notificacion.infrastructure.repositories.notificacion_adapter import NotificacionAdapter

# Instancia del adaptador de notificaciones
notificacion_adapter = NotificacionAdapter()

@receiver(email_updated)
def update_notificaciones_destinatario(sender, old_email, new_email, **kwargs):
    notificaciones = notificacion_adapter.get_by_email(old_email)
    for notificacion in notificaciones:
        notificacion.destinatario = new_email
        notificacion_adapter.update(notificacion)