import logging
from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated

from rest_framework.response import Response
from rest_framework.views import APIView
from Microservicios.actividades.applications.services.actividad_service import ActividadService
from Microservicios.actividades.infrastructure.serializers import ActividadSerializer
from Microservicios.actividades.infrastructure.repositories.actividad_adapter import ActividadAdapter
from Microservicios.campamento.infrastructure.repositories.grupo_adapter import GrupoAdapter


class ActividadView(generics.ListAPIView):
    serializer_class=ActividadSerializer
    permission_classes = [IsAuthenticated] 
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.actividad_service=ActividadService(ActividadAdapter(),GrupoAdapter())

    def get_queryset(self):
        return self.actividad_service.get_all_actividades()
    
    def post(self,request):
        data=request.data
        nombre=data.get('nombre')
        fecha=data.get('fecha')
        hora=data.get('hora')
        lugar=data.get('lugar')
        descripcion=data.get('descripcion')
        grupo_id = data.get('grupo')
        try:
            # Llamada al servicio que contiene la lógica de negocio
            self.actividad_service.create_actividad(nombre,fecha,hora,lugar,descripcion,grupo_id)
            return Response({"mensaje": "Actividad creada con éxito"}, status=status.HTTP_201_CREATED)
        except ValueError as e:
            # Captura el ValueError y devuelve un mensaje de error como respuesta
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
    def get(self, request, id=None,grupo_id=None, **kwargs):
        if id:
            try:
                actividad=self.actividad_service.get_id_actividad(id)
                return Response({
                    "id": actividad.id,
                    "nombre": actividad.nombre,
                    "fecha": actividad.fecha,
                    "hora": actividad.hora,
                    "lugar": actividad.lugar,
                    "descripcion": actividad.descripcion,
                    "estado": actividad.estado, 
                    "asignado": actividad.asignado
                }, status=status.HTTP_200_OK)
            except ValueError as e:
                # Captura el ValueError y devuelve un mensaje de error como respuesta
                return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
        elif grupo_id:
            try:
                actividades = self.actividad_service.get_actividad_grupo(grupo_id)
                serializer = self.serializer_class(actividades, many=True)
                return Response(serializer.data, status=status.HTTP_200_OK)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_404_NOT_FOUND)
        else: 
            actividades =self.get_queryset()
            serializer = self.serializer_class(actividades, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
    
    def delete(self, request, id=None, **kwargs):
        if id:
            try:
                self.actividad_service.delete_id_actividad(id)
                return Response({"mensaje": "Actividad eliminada con éxito"}, status=status.HTTP_204_NO_CONTENT)
            except ValueError as e:
                # Captura el ValueError y devuelve un mensaje de error como respuesta
                return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

    def put(self, request, id):
        data=request.data
        nombre=data.get('nombre')
        fecha=data.get('fecha')
        hora=data.get('hora')
        lugar=data.get('lugar')
        descripcion=data.get('descripcion')
        estado=data.get('estado')
        asignado=data.get('asignado')
        try:
            # Llamada al servicio que contiene la lógica de negocio
            self.actividad_service.update_id_actividad(id,nombre,fecha,hora,lugar,descripcion,estado,asignado)
            return Response({"mensaje": "Actividad actualizada"}, status=status.HTTP_200_OK)
        except ValueError as e:
            # Captura el ValueError y devuelve un mensaje de error como respuesta
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)