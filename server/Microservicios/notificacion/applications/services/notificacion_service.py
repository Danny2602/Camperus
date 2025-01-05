from Microservicios.notificacion.domain.repositories.notificacion_port import NotificacionPort
from Microservicios.notificacion.domain.entities.notificacion_model import Notificacion

class NotificacionService:
    def __init__(self, notificacion_repository: NotificacionPort):
        self.notificacion_repository = notificacion_repository
    
    def get_all_notificaciones(self):
        return self.notificacion_repository.get_all()
    
    def create_notificacion(self, destinatario, asunto, descripcion, fecha):
        notificacion=Notificacion(destinatario, asunto, descripcion, fecha)
        self.notificacion_repository.save_notificacion(notificacion)
        return notificacion
    
    def get_id_notificacion(self, id):
        return self.notificacion_repository.get_id(id)
    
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
