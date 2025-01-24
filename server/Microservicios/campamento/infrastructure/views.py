
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from Microservicios.campamento.infrastructure.serializers import CampamentoSerializer, GrupoSerializer

from Microservicios.campamento.infrastructure.repositories.campamento_adapter import CampamentoAdapter
from Microservicios.campamento.applications.service.campamento_service import CampamentoService

from Microservicios.campamento.applications.service.grupo_service import GrupoService
from Microservicios.campamento.infrastructure.repositories.grupo_adapter import GrupoAdapter
from Microservicios.trabajador.infrastructure.repositories.trabajador_adapter import TrabajadorAdapter

class CampamentoView(APIView):
    serializer_class=CampamentoSerializer
    permission_classes = [IsAuthenticated] 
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
    def get(self, request, id=None, **kwargs):
        if id:
            try:
                campamento = self.campamento_service.get_id_campamento(id)
                return Response({
                    "id": campamento.id,
                    "nombre": campamento.nombre,
                    "ubicacion": campamento.ubicacion,
                    "fecha_inicio": campamento.fecha_inicio,
                    "fecha_fin": campamento.fecha_fin,
                }, status=status.HTTP_200_OK)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_404_NOT_FOUND)
        else:
            campamentos = self.get_queryset()
            serializer = self.serializer_class(campamentos, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)

    def delete(self, request, id=None, **kwargs):
        if id:
            try:
                self.campamento_service.delete_id_campamento(id)  # Llamada al servicio para eliminar
                return Response({"mensaje": "Campamento eliminado con éxito"}, status=status.HTTP_204_NO_CONTENT)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_400_NOT_FOUND)
    def put(self, request,id):
        data = request.data
        nombre = data.get('nombre')
        ubicacion = data.get('ubicacion')
        fecha_inicio = data.get('fecha_inicio')
        fecha_fin = data.get('fecha_fin')
        
        try: 
            self.campamento_service.update_id_campamento(id, nombre, ubicacion, fecha_inicio, fecha_fin)
            return Response({"mensaje": "Campamento actualizado con éxito"}, status=status.HTTP_200_OK)
        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
    

class GrupoView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated] 
    serializer_class=GrupoSerializer
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.grupo_service=GrupoService(GrupoAdapter(),TrabajadorAdapter())

    def get_queryset(self):
        return self.grupo_service.get_all_grupos()
    
    def get(self, request, id=None, **kwargs):
        if id:
            try:
                grupo = self.grupo_service.get_id_grupo(id)
                return Response({
                    "id": grupo.id,
                    "nombre": grupo.nombre,
                    "descripcion": grupo.descripcion,
                    "trabajador_id": grupo.trabajador.id
                }, status=status.HTTP_200_OK)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_400_NOT_FOUND)
        else:
            GrupoSerializer = self.get_queryset()
            serializer = self.serializer_class(GrupoSerializer, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self,request):
        data=request.data
        nombre=data.get('nombre')
        descripcion=data.get('descripcion')


        try:
            # Llamada al servicio que contiene la lógica de negocio
            self.grupo_service.create_grupo(nombre, descripcion)
            return Response({"mensaje": "Grupo creado con éxito"}, status=status.HTTP_201_CREATED)
        
        except ValueError as e:
            # Captura el ValueError y devuelve un mensaje de error como respuesta
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
    
    def delete(self, request, id=None, **kwargs):
        if id:
            try:
                self.grupo_service.delete_id_grupo(id)  # Llamada al servicio para eliminar
                return Response({"mensaje": "grupo eliminado con éxito"}, status=status.HTTP_204_NO_CONTENT)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_400_NOT_FOUND)

    def put(self, request,id):
        data = request.data
        nombre = data.get('nombre')
        descripcion = data.get('descripcion')
        trabajador_id=data.get('trabajador_id')
        try: 
            self.grupo_service.update_id_grupo(id, nombre, descripcion,trabajador_id)
            return Response({"mensaje": "Grupo actualizado con éxito"}, status=status.HTTP_200_OK)
        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)