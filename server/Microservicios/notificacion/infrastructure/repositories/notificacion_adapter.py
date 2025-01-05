from Microservicios.notificacion.domain.repositories.notificacion_port import NotificacionPort
from Microservicios.notificacion.infrastructure.models import notificaciondb

class NotificacionAdapter(NotificacionPort):
    def get_all(self):
        return notificaciondb.objects.all()
    def save_notificacion(self, notificacion):
        notificacion_db=notificaciondb(
            destinatario=notificacion.destinatario,
            asunto=notificacion.asunto,
            descripcion=notificacion.descripcion,
            fecha=notificacion.fecha
        )
        notificacion_db.save()
        
    def delete_id(self,id):
        notificacion_db=notificaciondb.objects.get(id=id)
        notificacion_db.delete()

    def get_id(self, id):
        try:
            return notificaciondb.objects.get(id=id)
        except notificaciondb.DoesNotExist:
            raise ValueError(f"Notificacion con id {id} no existe.")


    def update(self, notificacion):
        notificacion_id=notificaciondb.objects.get(id=notificacion.id)
        
        notificacion_id.destinatario=notificacion.destinatario
        notificacion_id.asunto=notificacion.asunto
        notificacion_id.descripcion=notificacion.descripcion
        notificacion_id.fecha=notificacion.fecha
        notificacion_id.save()