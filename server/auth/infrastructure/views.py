from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny

from auth.infrastructure.repositories.user_adapter import UserAdapter
from auth.applications.services.user_service import UserService
from Microservicios.tutor.infrastructure.repositories.padre_adapter import PadreAdapter
from Microservicios.trabajador.infrastructure.repositories.trabajador_adapter import TrabajadorAdapter
from auth.infrastructure.serializers import UserSerializer
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

class RegistroView(APIView):
    serializer_class=UserSerializer
    permission_classes = [AllowAny]  # No requiere autenticación
    def post(self, request, *args, **kwargs):
        adapter_user = UserAdapter()  # Implementación de la infraestructura
        servicio_user = UserService(adapter_user, PadreAdapter(), TrabajadorAdapter())  # Inyección del repositorio
        data=request.data
        
        nombre = data.get('nombre')
        apellido = data.get('apellido')
        tlf = data.get('tlf')
        email = data.get('email')
        password = data.get('password')
        try:
            user, padre = servicio_user.create_register_padre(nombre, apellido, email, tlf, password)
            return Response( status=status.HTTP_201_CREATED)
        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
      

class LoginView(APIView):
    permission_classes = [] 
    def post(self, request):
        user_adapter = UserAdapter()
        user_service = UserService(user_adapter, PadreAdapter(), TrabajadorAdapter())

        email = request.data.get('email')
        password = request.data.get('password')

        # Validación básica de entrada
        if not email or not password:
            return Response({"error": "Email y contraseña son requeridos"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            # Autenticación del usuario
            user, user_type,padre_id = user_service.authenticate_user(email=email, password=password)
            if user is None:
                return Response({"error": "Credenciales inválidas"}, status=status.HTTP_401_UNAUTHORIZED)

            # Obtener tokens
            tokens = user_service.tokens_user(user)
            return Response({
                "message": f"Inicio de sesión exitoso como {user_type}",
                "tokens": tokens,
                "user_type": user_type,
                "padre_id": padre_id
            }, status=status.HTTP_200_OK)
        
        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

class CustomTokenObtainPairView(TokenObtainPairView):
    # Puedes personalizar esta vista si es necesario
    pass

class CustomTokenRefreshView(TokenRefreshView):
    # Puedes personalizar esta vista si es necesario
    pass