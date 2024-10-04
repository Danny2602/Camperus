from rest_framework import generics, status
from rest_framework.response import Response
from tutor.infrastructure.serializers import PadreSerializer
from tutor.applications.service.padre_service import PadreService
from tutor.infrastructure.repositories.padre_adapter import PadreAdapter
class PadreView(generics.ListCreateAPIView):
    serializer_class=PadreSerializer
    
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.padre_service=PadreService(PadreAdapter())

    def get_queryset(self):
        return self.padre_service.get_all_padres() 
    
    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(data=request.data)
        if serializer.is_valid():
            self.padre_service.padre_create(**serializer.validated_data)
            return Response({"message": "Padre creado con éxito"}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    def get(self, request, id, **kwargs):  # Cambia 'id' por 'pk' si usas pk en tu URL
        try:
            padre=self.padre_service.get_id_padre(id)# Usa 'id' directamente
            
            return Response({
                "id":padre.id,
                "nombre":padre.nombre,
                "apellido":padre.apellido,
                "email":padre.email,
                "tlf":padre.tlf
                
            })
        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_404_NOT_FOUND)
    
