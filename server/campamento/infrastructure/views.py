from typing import Any
from rest_framework import generics, status
from rest_framework.response import Response
from campamento.applications.campista_service import CampistaService
from campamento.infrastructure.serializers import CampamentoSerializador
from campamento.infrastructure.repositories.campista_adapter import CampistaAdapter
class CampistaView(generics.ListCreateAPIView):
    serializer_class=CampamentoSerializador
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.campamento_service = CampistaService(CampistaAdapter())

    def get_queryset(self):
        return self.campamento_service.get_all_campista()
    
    def post(self, request, *args, **kwargs):
        data=request.data
        nombre = data.get('nombre')
        fecha_nacimiento = data.get('fecha_nacimiento')
        edad = data.get('edad')
        direccion = data.get('direccion')
        estado = data.get('estado')
        try:
            # Llamada al servicio que contiene la lógica de negocio
            self.campamento_service.campista_create(nombre,fecha_nacimiento,edad,direccion,estado)
            return Response({"mensaje": "Padre creado con éxito"}, status=status.HTTP_201_CREATED)
        
        except ValueError as e:
            # Captura el ValueError y devuelve un mensaje de error como respuesta
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
