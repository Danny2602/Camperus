import logging
from rest_framework.views import APIView
from rest_framework import generics, status
from rest_framework.response import Response
from Microservicios.tutor.infrastructure.serializers import PadreSerializer
from auth.infrastructure.repositories.user_adapter import UserAdapter
from auth.applications.services.user_service import UserService
from Microservicios.tutor.applications.service.padre_service import PadreService
from Microservicios.tutor.infrastructure.repositories.padre_adapter import PadreAdapter
from auth.infrastructure.repositories.user_adapter import UserAdapter
from Microservicios.trabajador.infrastructure.repositories.trabajador_adapter import TrabajadorAdapter

class PadreView(APIView):
    serializer_class=PadreSerializer


    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.padre_service = PadreService(PadreAdapter(), UserService(UserAdapter(),PadreAdapter(),TrabajadorAdapter))
  

    def get_queryset(self):
        return self.padre_service.get_all_padres()
    
   
    def post(self, request):
        data = request.data
        nombre = data.get('nombre')
        apellido = data.get('apellido')
        email = data.get('email')
        tlf = data.get('tlf')
        password = data.get('password')  # Obtén la contraseña del request

        try:
            # Llamada al servicio que contiene la lógica de negocio
            padre = self.padre_service.create_padre(nombre, apellido, email, tlf, password)
            serializer = self.serializer_class(padre)
            return Response(serializer.data, status=status.HTTP_201_CREATED)

        except ValueError as e:
            # Captura el ValueError y devuelve un mensaje de error como respuesta
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

        except Exception as e:
            # Registrar el error exacto antes de enviar la respuesta genérica
            logging.error(f"Error inesperado: {str(e)}", exc_info=True)  # Agrega exc_info para más detalles
            return Response({"error": "Ocurrió un error inesperado"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


    # def post(self, request, *args, **kwargs):
    #     serializer = self.serializer_class(data=request.data)
    #     if serializer.is_valid():
    #         self.padre_service.padre_create(**serializer.validated_data)
    #         return Response({"message": "Padre creado con éxito"}, status=status.HTTP_201_CREATED)
    #     return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def get(self, request, id=None, **kwargs):
        if id:
            # Caso cuando se pasa un ID para obtener un padre específico
            try:
                padre = self.padre_service.get_id_padre(id)
                return Response({
                    "id": padre.id,
                    "nombre": padre.nombre,
                    "apellido": padre.apellido,
                    "email": padre.email,
                    "tlf": padre.tlf
                }, status=status.HTTP_200_OK)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_404_NOT_FOUND)
        else:
            # Caso cuando no se pasa un ID, devolver todos los padres
            padres = self.get_queryset()
            serializer = self.serializer_class(padres, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)

    def delete(self, request, id=None, **kwargs):
         if id:
            try:
                self.padre_service.delete_id_padre(id)  # Aquí llamamos al servicio para eliminar
                return Response({"mensaje": "Padre eliminado con éxito"}, status=status.HTTP_204_NO_CONTENT)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_404_NOT_FOUND)
    def put(self,request,id):
        data = request.data
        nombre = data.get('nombre')
        apellido = data.get('apellido')
        email = data.get('email')
        tlf = data.get('tlf')
        
        try:
            
            self.padre_service.update_id_padre(id,nombre, apellido, email, tlf)
            return Response({"mensaje": "Padre actualizado"}, status=status.HTTP_200_OK)
        except ValueError as e:
            # Captura el ValueError y devuelve un mensaje de error como respuesta
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

    # def get(self, request, id, **kwargs):  # Cambia 'id' por 'pk' si usas pk en tu URL
    #     try:
    #         padre=self.padre_service.get_id_padre(id)# Usa 'id' directamente

    #         return Response({
    #             "id":padre.id,
    #             "nombre":padre.nombre,
    #             "apellido":padre.apellido,
    #             "email":padre.email,
    #             "tlf":padre.tlf

    #         })
    #     except ValueError as e:
    #         return Response({"error": str(e)}, status=status.HTTP_404_NOT_FOUND)

