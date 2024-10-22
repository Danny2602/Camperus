import logging
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from tareas.applications.services.actividad_service import ActividadService
from tareas.infrastructure.serializers import ActividadSerializer,GrupoSerializer
from tareas.infrastructure.repositories.actividad_adapter import ActividadAdapter

from tareas.infrastructure.repositories.grupo_adapter import GrupoAdapter
from tareas.applications.services.grupo_service import GrupoService

class ActividadView(generics.ListAPIView):
    serializer_class=ActividadSerializer
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.actividad_service=ActividadService(ActividadAdapter())

    def get_queryset(self):
        return self.actividad_service.get_all_actividades()
    
    def post(self,request):
        data=request.data
        nombre=data.get('nombre')
        fecha=data.get('fecha')
        hora=data.get('hora')
        lugar=data.get('lugar')
        descripcion=data.get('descripcion')
        try:
            # Llamada al servicio que contiene la lógica de negocio
            self.actividad_service.create_actividad(nombre,fecha,hora,lugar,descripcion)
            return Response({"mensaje": "actividad creado con éxito"}, status=status.HTTP_201_CREATED)
        
        except ValueError as e:
            # Captura el ValueError y devuelve un mensaje de error como respuesta
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
    

class GrupoView(APIView):
    serializer_class=GrupoSerializer
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.grupo_service=GrupoService(GrupoAdapter())

    def get_queryset(self):
        return self.grupo_service.get_all_grupos()
    
    def post(self,request):
        data=request.data
        nombre=data.get('nombre')

        try:
            # Llamada al servicio que contiene la lógica de negocio
            self.grupo_service.create_grupo(nombre)
            return Response({"mensaje": "Grupo creado con éxito"}, status=status.HTTP_201_CREATED)
        
        except ValueError as e:
            # Captura el ValueError y devuelve un mensaje de error como respuesta
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
    
