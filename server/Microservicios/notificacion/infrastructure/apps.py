from django.apps import AppConfig
class NotificacionInfraConfig(AppConfig):
    name='Microservicios.notificacion.infrastructure'
    label='notificacion_infrastructure'
    def ready(self):
        import Microservicios.notificacion.applications.services.receivers  # Importa el receptor de señales