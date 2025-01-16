from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from Microservicios.reglas.applications.services.regla_service import ReglaService
from Microservicios.reglas.infrastructure.serializers import ReglaSerializer
from Microservicios.reglas.infrastructure.repositories.regla_adapter import ReglaAdapter

class ReglaView(generics.ListAPIView):
    permission_classes = [IsAuthenticated] 

    serializer_class=ReglaSerializer
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.regla_service=ReglaService(ReglaAdapter())

    def get_queryset(self):
        return self.regla_service.get_all_reglas()

    def post(self, request):
        data=request.data
        nombre=data.get('nombre')
        descripcion=data.get('descripcion')
        asignado=data.get('asignado')
        try:
            self.regla_service.create_regla(nombre,descripcion,asignado)
            return Response({"mensaje": "Regla creada con éxito"}, status=status.HTTP_201_CREATED)

        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
    
    def get(self, request, id=None, **kwargs):
        if id:
            try:
                regla=self.regla_service.get_id_regla(id)
                return Response({
                    "id": regla.id,
                    "nombre": regla.nombre,
                    "descripcion": regla.descripcion,
                    "asignado": regla.asignado
                }, status=status.HTTP_200_OK)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_404_NOT_FOUND)
        else: 
            reglas =self.get_queryset()
            serializer = self.serializer_class(reglas, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
    
    def delete(self, request, id=None, **kwargs):
        if id:
            try:
                self.regla_service.delete_id_regla(id)
                return Response({"mensaje": "Regla eliminada con éxito"}, status=status.HTTP_204_NO_CONTENT)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

    def put(self, request, id):
        data=request.data
        nombre=data.get('nombre')
        descripcion=data.get('descripcion')
        asignado=data.get('asignado')
        try:
            self.regla_service.update_id_regla(id,nombre,descripcion,asignado)
            return Response({"mensaje": "Regla actualizada con éxito"}, status=status.HTTP_200_OK)
        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)