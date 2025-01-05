from auth.domain.entities.user_model import User
from auth.domain.repositories.user_port import UserPort
from Microservicios.tutor.domain.repositories.padre_port import PadrePort
from Microservicios.trabajador.domain.repositories.trabajador_port import TrabajadorPort
#libreria manejo de tokens de refresco de django resframework
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth.hashers import make_password
class UserService:
    def __init__(self,user_repository:UserPort,padre_repository:PadrePort,trabajador_repository:TrabajadorPort):
        self.user_repository=user_repository
        self.padre_repository=padre_repository
        self.trabajador_repository=trabajador_repository
    
    def create_user(self, email, password, role):
        hashed_password = make_password(password)
        user = User(email=email, password=hashed_password, role=role)
        django_user = self.user_repository.save_user(user)
        return django_user
    
    def email_get_user(self,email):
        user=self.user_repository.get_user(email)
        if user is None:
            raise ValueError("User not found")
    #autentificar usuarios

    def authenticate_user(self, email, password):
        user = self.user_repository.user_auth(email=email, password=password)
        if user is None:
            raise ValueError("Credenciales invalidas")
        
        user_type = user.role  # Devuelve el rol del usuario directamente
        
        if user_type == 'padre':
            padre_id = self.padre_repository.get_by_email(email)
            return user, user_type, padre_id
        elif user_type == 'trabajador':
            trabajador_id = self.trabajador_repository.get_by_email(email)
            return user, user_type, trabajador_id
        else:
            return user, user_type, None

    def tokens_user(self, user):
        refresh = RefreshToken.for_user(user)
        return {
            'refresh': str(refresh),
            'access': str(refresh.access_token)
        }

    

    

