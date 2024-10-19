
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from auth.infrastructure.repositories.user_adapter import UserAdapter
from auth.applications.services.user_service import UserService
from auth.infrastructure.serializers import UserSerializer

class RegistroView(APIView):
    def post(self, request, *args, **kwargs):
        adapter_user = UserAdapter()  # Implementación de la infraestructura
        servicio_user = UserService(adapter_user)  # Inyección del repositorio

        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            servicio_user.create_user(
                email=serializer.validated_data['email'],
                password=serializer.validated_data['password']
            )
            return Response({"mensaje": "Usuario registrado con éxito"}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
