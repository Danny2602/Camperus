# tutor/infrastructure/views/padre_view.py
from typing import Any
from rest_framework import generics, status
from rest_framework.response import Response
from tutor.applications.padre_service import PadreService
from tutor.applications.emergencia_service import EmergenciaService
from tutor.infrastructure.repositories.padre_repository_impl import PadreRepositoryImpl
from tutor.infrastructure.repositories.emergencia_repository_impl import EmergenciaRepositoryImpl
from tutor.infrastructure.serializers import PadreSerializer, EmergenciaSerializer

class PadreView(generics.ListCreateAPIView):
    serializer_class = PadreSerializer

    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.service = PadreService(PadreRepositoryImpl())

    def get_queryset(self):
        return self.service.get_all_padres()  # Obtiene los padres a través del servicio


    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(data=request.data)
        if serializer.is_valid():
            self.service.create_padre(**serializer.validated_data)
            return Response({"message": "Padre creado con éxito"}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class EmergenciaView(generics.ListCreateAPIView):
    serializer_class=EmergenciaSerializer

    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.service = EmergenciaService(EmergenciaRepositoryImpl())
    
    def get_queryset(self):
        return self.service.get_all_emergencia()
    
    def post(self, request, *args, **kwargs):
        serializer=self.serializer_class(data=request.data)
        if serializer.is_valid():
            self.service.create_emergencia(**serializer.validated_data)
            return Response({"mensaje": "Emergenia insertada con exito"},status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def put(self, request, id, *args, **kwargs):
        serializer = self.serializer_class(data=request.data)  # Inicializar el serializador con los datos de la solicitud
    
        if serializer.is_valid():  # Validar los datos del serializador
            actualizada = self.service.update_emergencia(id, **serializer.validated_data)  # Actualizar la emergencia usando el ID
            if actualizada:  # Si la actualización fue exitosa
                return Response({"mensaje": "Emergencia actualizada con éxito"}, status=status.HTTP_200_OK)
            else:  # Si la emergencia no se encontró
                return Response({"mensaje": "Emergencia no encontrada"}, status=status.HTTP_404_NOT_FOUND)
    
        # Si los datos no son válidos, devolver los errores de validación
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, id, **kwargs):  # Cambia 'id' por 'pk' si usas pk en tu URL
        try:
            self.service.delete_emergencia(id)  # Usa 'id' directamente
            return Response({"mensaje": "Emergencia eliminada con éxito"}, status=status.HTTP_204_NO_CONTENT)
        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_404_NOT_FOUND)