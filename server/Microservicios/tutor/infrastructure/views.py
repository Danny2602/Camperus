import logging
from rest_framework.views import APIView
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.permissions import AllowAny

from rest_framework.permissions import IsAuthenticated
from Microservicios.tutor.infrastructure.serializers import PadreSerializer
from auth.infrastructure.repositories.user_adapter import UserAdapter
from auth.applications.services.user_service import UserService
from Microservicios.tutor.applications.service.padre_service import PadreService
from Microservicios.tutor.infrastructure.repositories.padre_adapter import PadreAdapter
from auth.infrastructure.repositories.user_adapter import UserAdapter
from Microservicios.trabajador.infrastructure.repositories.trabajador_adapter import TrabajadorAdapter

class PadreView(APIView):
    serializer_class = PadreSerializer
    permission_classes = [IsAuthenticated]

    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.padre_service = PadreService(PadreAdapter(), UserService(UserAdapter(), PadreAdapter(), TrabajadorAdapter))

    def get_queryset(self):
        return self.padre_service.get_all_padres()

    def post(self, request):
        data = request.data
        nombre = data.get('nombre')
        apellido = data.get('apellido')
        email = data.get('email')
        tlf = data.get('tlf')
        password = data.get('password')

        try:
            padre = self.padre_service.create_padre(nombre, apellido, email, tlf, password)
            serializer = self.serializer_class(padre)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

    def get(self, request, id=None, **kwargs):
        if id:
            try:
                padre = self.padre_service.get_id_padre(id)
                serializer = self.serializer_class(padre)
                return Response(serializer.data, status=status.HTTP_200_OK)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_404_NOT_FOUND)
        else:
            padres = self.get_queryset()
            serializer = self.serializer_class(padres, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)

    def delete(self, request, id=None, **kwargs):
        if id:
            try:
                self.padre_service.delete_id_padre(id)
                return Response({"mensaje": "Padre eliminado con éxito"}, status=status.HTTP_204_NO_CONTENT)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_404_NOT_FOUND)

    def put(self, request, id):
        data = request.data
        nombre = data.get('nombre')
        apellido = data.get('apellido')
        email = data.get('email')
        tlf = data.get('tlf')

        try:
            self.padre_service.update_id_padre(id, nombre, apellido, email, tlf)
            return Response({"mensaje": "Padre actualizado"}, status=status.HTTP_200_OK)
        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)


class VerifyPasswordView(APIView):
    permission_classes = [IsAuthenticated]
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.padre_service = PadreService(PadreAdapter(), UserService(UserAdapter(), PadreAdapter(), TrabajadorAdapter()))

    def post(self, request):
        data = request.data
        user_id = data.get('user_id')
        password = data.get('password')
        try:
            self.padre_service.verify_password(user_id, password)
            return Response({"message": "Credenciales válidas"}, status=status.HTTP_200_OK)
        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
        
    def put(self, request, user_id=None, **kwargs):
        data = request.data
        password = data.get('new_password')
        try:
            self.padre_service.update_password(user_id,password)
            return Response({"mensaje": "Padre actualizado"}, status=status.HTTP_200_OK)
        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)