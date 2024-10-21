from typing import Any
from rest_framework import generics, status
from rest_framework.response import Response
from campamento.applications.service.campista_service import CampistaService
from campamento.infrastructure.serializers import CampistaSerializador,CampamentoSerializador

from campamento.infrastructure.repositories.campista_adapter import CampistaAdapter
from campamento.infrastructure.repositories.campamento_adapter import CampamentoAdapter
from campamento.applications.service.campamento_service import CampamentoService
class CampistaView(generics.ListCreateAPIView):
    serializer_class=CampistaSerializador
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.campista_service = CampistaService(CampistaAdapter())

    def get_queryset(self):
        return self.campista_service.get_all_campista()
    
    def post(self, request, *args, **kwargs):
        data=request.data
        nombre = data.get('nombre')
        fecha_nacimiento = data.get('fecha_nacimiento')
        edad = data.get('edad')
        direccion = data.get('direccion')
        estado = data.get('estado')
        try:
            # Llamada al servicio que contiene la lógica de negocio
            self.campista_service.create_campista(nombre,fecha_nacimiento,edad,direccion,estado)
            return Response({"mensaje": "Campista creado con éxito"}, status=status.HTTP_201_CREATED)
        
        except ValueError as e:
            # Captura el ValueError y devuelve un mensaje de error como respuesta
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

class CampamentoView(generics.ListAPIView):
    serializer_class=CampamentoSerializador
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.campamento_service=CampamentoService(CampamentoAdapter())
    
    def get_queryset(self):
        return self.campamento_service.get_all_campamentos()
    
    def post(self,request):
        data=request.data
        nombre = data.get('nombre')
        ubicacion = data.get('ubicacion')
        fecha_inicio = data.get('fecha_inicio')
        fecha_fin = data.get('fecha_fin')
        
        try:
            # Llamada al servicio que contiene la lógica de negocio
            self.campamento_service.create_campamento(nombre,ubicacion,fecha_inicio,fecha_fin)
            return Response({"mensaje": "Campamento creado con éxito"}, status=status.HTTP_201_CREATED)
        
        except ValueError as e:
            # Captura el ValueError y devuelve un mensaje de error como respuesta
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
