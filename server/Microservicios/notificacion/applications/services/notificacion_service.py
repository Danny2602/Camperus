from Microservicios.notificacion.domain.repositories.notificacion_port import NotificacionPort
from Microservicios.notificacion.domain.entities.notificacion_model import Notificacion
from auth.domain.repositories.user_port import UserPort
from datetime import datetime
from django.dispatch import receiver
from auth.infrastructure.signals import email_updated

class NotificacionService:
    def __init__(self, notificacion_repository: NotificacionPort,user_repository: UserPort):
        self.notificacion_repository = notificacion_repository
        self.user_repository=user_repository
    
    def get_all_notificaciones(self,date=None):
        return self.notificacion_repository.get_all(date)
    
    def create_notificacion(self, destinatario, asunto, descripcion, enviado_por):
        if destinatario is None:
            destinatario='camperus@gmail.com'
        user = self.user_repository.get_user(enviado_por)
        fecha = datetime.now().strftime('%Y-%m-%d')
        notificacion = Notificacion(destinatario, asunto, descripcion, fecha, enviado_por=user)
        self.notificacion_repository.save_notificacion(notificacion)
        return notificacion
    
    
    def get_id_notificacion(self, email,date=None):
        notificaciones = self.notificacion_repository.get_by_email(email,date)
        result = []
        for notificacion in notificaciones:
            if notificacion.enviado_por:
                user = self.user_repository.get_id(notificacion.enviado_por.id)
                enviado_por_email = user.email if user else 'desconocido'
            else:
                enviado_por_email = 'camperus@gmail.com'
            
            result.append({
                "id": notificacion.id,
                "destinatario": notificacion.destinatario,
                "asunto": notificacion.asunto,
                "descripcion": notificacion.descripcion,
                "fecha": notificacion.fecha,
                "hora": notificacion.hora_creacion,
                "enviado_por": enviado_por_email
            })
        return result[::-1]
    
    def get_by_enviado_por(self, id,date=None):
        if id is None:
            notificaciones = self.notificacion_repository.get_by_enviado_null(date)
        else:
        
            notificaciones = self.notificacion_repository.get_by_enviado_por(id)
        result = []
        for notificacion in notificaciones:
            result.append({
                "id": notificacion.id,
                "destinatario": notificacion.destinatario,
                "asunto": notificacion.asunto,
                "descripcion": notificacion.descripcion,
                "hora": notificacion.hora_creacion,
                "fecha": notificacion.fecha

            })
        return result[::-1]


    def delete_id_notificacion(self, id):
        if not self.notificacion_repository.get_id(id):
            raise ValueError("Notificacion no encontrada")
        self.notificacion_repository.delete_id(id)
    
    def update_id_notificacion(self, id, destinatario, asunto, descripcion, fecha):
        notificacion_id=self.notificacion_repository.get_id(id)
        if not notificacion_id:
            raise ValueError("Notificacion no encontrada")
        notificacion_id.destinatario=destinatario
        notificacion_id.asunto=asunto
        notificacion_id.descripcion=descripcion
        notificacion_id.fecha=fecha
        self.notificacion_repository.update(notificacion_id)

    # @receiver(email_updated)
    # def update_notificaciones_destinatario(self, sender, old_email, new_email, **kwargs):
    #     notificaciones = self.notificacion_repository.get_by_email(old_email)
    #     for notificacion in notificaciones:
    #         notificacion.destinatario = new_email
    #         self.notificacion_repository.update(notificacion)