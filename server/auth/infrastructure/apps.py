from django.apps import AppConfig
class AuthInfraConfig(AppConfig):
    name='auth.infrastructure'
    label='auth_infrastructure'
    def ready(self):
        import auth.infrastructure.signals
        import Microservicios.notificacion.applications.services.notificacion_service