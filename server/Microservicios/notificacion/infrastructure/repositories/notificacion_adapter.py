from Microservicios.notificacion.domain.repositories.notificacion_port import NotificacionPort
from Microservicios.notificacion.infrastructure.models import notificaciondb
from Microservicios.notificacion.infrastructure.serializers import NotificacionSerializer

from datetime import date

class NotificacionAdapter(NotificacionPort):
    def get_all(self, filter_date=None):
        if filter_date is None:
            filter_date = date.today()
        notificaciones = notificaciondb.objects.filter(fecha=filter_date)
        serializer = NotificacionSerializer(notificaciones, many=True)
        return serializer.data

    def save_notificacion(self, notificacion):
        notificacion_db=notificaciondb(
            destinatario=notificacion.destinatario,
            asunto=notificacion.asunto,
            descripcion=notificacion.descripcion,
            fecha=notificacion.fecha,
            enviado_por=notificacion.enviado_por
        )
        notificacion_db.save()
        
    def delete_id(self,id):
        notificacion_db=notificaciondb.objects.get(id=id)
        notificacion_db.delete()

    def get_by_email(self, email, filter_date=None):
        if filter_date is None:
            filter_date = date.today()
        try:
            notificaciones = notificaciondb.objects.filter(destinatario=email, fecha=filter_date)
            return notificaciones
        except notificaciondb.DoesNotExist:
            raise ValueError(f"No hay notificaciones para el destinatario {email} en la fecha {filter_date}")

        
    def get_by_enviado_por(self, id):
        try:
            return notificaciondb.objects.filter(enviado_por=id)
        except notificaciondb.DoesNotExist:
            raise ValueError(f"Notificacion con id {id} no existe.")
    
    def get_by_enviado_null(self, filter_date=None):
        if filter_date is None:
            filter_date = date.today()
        try:
            notificaciones = notificaciondb.objects.filter(enviado_por__isnull=True, fecha=filter_date)
            return notificaciones
        except notificaciondb.DoesNotExist:
            raise ValueError("No hay notificaciones enviadas")

    def update(self, notificacion):
        notificacion_id=notificaciondb.objects.get(id=notificacion.id)
        
        notificacion_id.destinatario=notificacion.destinatario
        notificacion_id.asunto=notificacion.asunto
        notificacion_id.descripcion=notificacion.descripcion
        notificacion_id.fecha=notificacion.fecha
        notificacion_id.save()