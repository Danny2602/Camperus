from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from Microservicios.notificacion.applications.services.notificacion_service import NotificacionService
from Microservicios.notificacion.infrastructure.serializers import NotificacionSerializer
from Microservicios.notificacion.infrastructure.repositories.notificacion_adapter import NotificacionAdapter
from auth.infrastructure.repositories.user_adapter import UserAdapter

class NotificacionView(generics.ListAPIView):
    serializer_class = NotificacionSerializer
    permission_classes = [IsAuthenticated] 

    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.notificacion_service = NotificacionService(NotificacionAdapter(),UserAdapter())
    
    def get_queryset(self):
        return self.notificacion_service.get_all_notificaciones()

    def post(self, request):
        data = request.data
        destinatario = data.get('destinatario')
        asunto = data.get('asunto')
        descripcion = data.get('descripcion')
        enviado_por = data.get('enviado_por')
        try:
            self.notificacion_service.create_notificacion(destinatario, asunto, descripcion,enviado_por)
            return Response({"mensaje": "Notificacion creada con éxito"}, status=status.HTTP_201_CREATED)
        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

    def get(self, request, email=None,id=None, **kwargs):
        if email:
            try:
                notificaciones = self.notificacion_service.get_id_notificacion(email)
                return Response(notificaciones, status=status.HTTP_200_OK)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_404_NOT_FOUND)
        elif id:
            if id == "null":
                id = None
            try:
                notificaciones = self.notificacion_service.get_by_enviado_por(id)
                return Response(notificaciones, status=status.HTTP_200_OK)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_404_NOT_FOUND)
        else:
            notificaciones = self.get_queryset()
            serializer = self.serializer_class(notificaciones, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
    

    def delete(self, request, id=None, **kwargs):
        if id:
            try:
                self.notificacion_service.delete_id_notificacion(id)
                return Response({"mensaje": "Notificacion eliminada con éxito"}, status=status.HTTP_204_NO_CONTENT)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
    
    def put(self, request, id):
        data = request.data
        destinatario = data.get('destinatario')
        asunto = data.get('asunto')
        descripcion = data.get('descripcion')
        fecha = data.get('fecha')
        try:
            self.notificacion_service.update_id_notificacion(id, destinatario, asunto, descripcion, fecha)
            return Response({"mensaje": "Notificacion actualizada con éxito"}, status=status.HTTP_200_OK)
        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
