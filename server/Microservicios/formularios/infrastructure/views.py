from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from Microservicios.formularios.applications.services.formulario_service import FormularioService
from Microservicios.formularios.infrastructure.serializers import FormularioSerializer
from Microservicios.formularios.infrastructure.repositories.formulario_adapter import FormularioAdapter

class FormularioView(generics.ListAPIView):
    serializer_class = FormularioSerializer
    permission_classes = [IsAuthenticated] 

    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.formulario_service = FormularioService(FormularioAdapter())
    
    def get_queryset(self):
        return self.formulario_service.get_all_formularios()
    
    def post(self, request):
        data = request.data
        tipo = data.get('tipo')
        nombre = data.get('nombre')
        contenido = data.get('contenido')
        fecha = data.get('fecha')
        try:
            self.formulario_service.create_formulario(tipo, nombre, contenido, fecha)
            return Response({"mensaje": "Formulario creado con éxito"}, status=status.HTTP_201_CREATED)
        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
    
    def get(self, request, id=None, **kwargs):
        if id:
            try:
                formulario = self.formulario_service.get_id_formulario(id)
                return Response({
                    "id": formulario.id,
                    "tipo": formulario.tipo,
                    "nombre": formulario.nombre,
                    "contenido": formulario.contenido,
                    "fecha": formulario.fecha
                }, status=status.HTTP_200_OK)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_404_NOT_FOUND)
        else: 
            formularios = self.get_queryset()
            serializer = self.serializer_class(formularios, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
    
    def delete(self, request, id=None, **kwargs):
        if id:
            try:
                self.formulario_service.delete_id_formulario(id)
                return Response({"mensaje": "Formulario eliminado con éxito"}, status=status.HTTP_204_NO_CONTENT)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
    
    def put(self,request,id):
        data = request.data
        tipo = data.get('tipo')
        nombre = data.get('nombre')
        contenido = data.get('contenido')
        fecha = data.get('fecha')
        try:
            self.formulario_service.update_id_formulario(id, tipo, nombre, contenido, fecha)
            return Response({"mensaje": "Formulario actualizado con éxito"}, status=status.HTTP_200_OK)
        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
