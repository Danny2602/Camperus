
import logging
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.db import transaction
from rest_framework.permissions import IsAuthenticated
from Microservicios.campista.infrastructure.serializers import CampistaSerializer
from Microservicios.campista.applications.service.campista_service import CampistaService
from Microservicios.campista.infrastructure.repositories.campista_adapter import CampistaAdapter
from Microservicios.tutor.infrastructure.repositories.padre_adapter import PadreAdapter
from Microservicios.campamento.infrastructure.repositories.grupo_adapter import GrupoAdapter
from Microservicios.campista.applications.service.campista_service_drive import CampistaServiceDrive
from Microservicios.campista.infrastructure.repositories.campista_drive_adapter import DriveAdapter
from rest_framework.pagination import PageNumberPagination

class CampistaPagination(PageNumberPagination):
    page_size = 7  
    page_size_query_param = 'page_size'
    max_page_size = 100
class CampistaView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated] 

    serializer_class=CampistaSerializer
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        
        drive_adapter = DriveAdapter()
        campista_service_drive = CampistaServiceDrive(drive_adapter)
        self.campista_service = CampistaService(CampistaAdapter(), PadreAdapter(),GrupoAdapter(), campista_service_drive)

        
    def get_queryset(self):
        # Obtener los parámetros de paginación de la solicitud
        page = self.request.query_params.get('page', 1)
        page_size = self.request.query_params.get('page_size', 7)
        filters = self.request.query_params.get('filters', '[]')
        # Convertir los filtros de JSON a una lista de diccionarios
        import json
        filters = json.loads(filters)
        # Llamar al servicio con los parámetros de paginación y filtros
        data, total, total_pages = self.campista_service.get_all_campistas(page=int(page), page_size=int(page_size), filters=filters)
        self.total = total
        self.total_pages = total_pages
        return data
    
    def post(self, request, *args, **kwargs):
        data = request.data
        nombre = data.get('nombre')
        fecha_nacimiento = data.get('fecha_nacimiento')
        edad = data.get('edad')
        direccion = data.get('direccion')
        estado = data.get('estado')
        padre_id = data.get('padre_id')
        imagen = request.FILES.get('imagen')

        try:
            # Llamada al servicio que contiene la lógica de negocio
            campista = self.campista_service.create_campista(nombre, fecha_nacimiento, edad, direccion, estado, padre_id, imagen)
            serializer = self.serializer_class(campista)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        except ValueError as e:
            # Captura el ValueError y devuelve un mensaje de error como respuesta
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
    def get(self, request, id=None, padre_id=None,grupo_id=None, **kwargs):
        if id:
            try:
                campista = self.campista_service.get_id_campista(id)
                return Response({
                    "id": campista.id,
                    "nombre": campista.nombre,
                    "fecha_nacimiento": campista.fecha_nacimiento,
                    "edad": campista.edad,
                    "direccion": campista.direccion,
                    "estado": campista.estado,
                    "imagen_url": campista.imagen_url,
                    "grupo_id": campista.grupo_id,
                    "padre_id": campista.padre_id
                }, status=status.HTTP_200_OK)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_404_NOT_FOUND)
        elif padre_id:
            try:
                campistas = self.campista_service.get_campistas_padre(padre_id)
                serializer = self.serializer_class(campistas, many=True)
                return Response(serializer.data, status=status.HTTP_200_OK)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_404_NOT_FOUND)
        elif grupo_id:
            try:
                campistas = self.campista_service.get_campistas_grupo(grupo_id)
                serializer = self.serializer_class(campistas, many=True)
                return Response(serializer.data, status=status.HTTP_200_OK)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_404_NOT_FOUND)
        else:
            # Obtener los parámetros de paginación de la solicitud
            page = request.query_params.get('page', 1)
            page_size = request.query_params.get('page_size', 7)
            filters = request.query_params.get('filters', '[]')

            # Convertir los filtros de JSON a una lista de diccionarios
            import json
            filters = json.loads(filters)

            # Llamar al servicio con los parámetros de paginación y filtros
            data, total, total_pages = self.campista_service.get_all_campistas(page=int(page), page_size=int(page_size), filters=filters)
            response_data = {
                'total': total,
                'total_pages': total_pages,
                'results': data
            }
            return Response(response_data, status=status.HTTP_200_OK)

   
    
    def delete(self, request, id=None, **kwargs):
        if id:
            try:
                self.campista_service.delete_id_campista(id)  # Llamada al servicio para eliminar
                return Response({"mensaje": "Campista eliminado con éxito"}, status=status.HTTP_204_NO_CONTENT)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_400_NOT_FOUND)
    
    def put(self, request, id):
        data = request.data
        nombre = data.get('nombre')
        fecha_nacimiento = data.get('fecha_nacimiento')
        edad = data.get('edad')
        direccion = data.get('direccion')
        estado = data.get('estado')
        padre_id = data.get('padre_id')
        imagen = request.FILES.get('imagen')

        try:
            # Llamada al servicio que contiene la lógica de negocio
            self.campista_service.update_id_campista(id, nombre, fecha_nacimiento, edad, direccion, estado, padre_id, imagen)
            return Response({"mensaje": "Campista actualizado"}, status=status.HTTP_200_OK)
        except ValueError as e:
            # Captura el ValueError y devuelve un mensaje de error como respuesta
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

class UpdateCampistaGroupView(APIView):
    permission_classes = [IsAuthenticated] 

    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.campista_service = CampistaService(CampistaAdapter(), PadreAdapter(), GrupoAdapter(), CampistaServiceDrive(DriveAdapter()))

    @transaction.atomic
    def put(self, request, *args, **kwargs):
        data = request.data
        campista_ids = data.get('campista_ids', [])
        grupo_id = data.get('grupo_id')

        if not campista_ids:
            return Response({"error": "campista_ids es requerido"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            self.campista_service.update_campista_grupos(campista_ids, grupo_id)
            return Response({"mensaje": "Grupo actualizado para los campistas seleccionados"}, status=status.HTTP_200_OK)
        except ValueError as e:
            return Response({"Error": str(e)}, status=status.HTTP_400_BAD_REQUEST)