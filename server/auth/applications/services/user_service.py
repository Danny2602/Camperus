from auth.domain.entities.user_model import User
from auth.domain.repositories.user_port import UserPort
#libreria manejo de tokens de refresco de django resframework
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth.hashers import make_password
class UserService:
    def __init__(self,user_repository:UserPort):
        self.user_repository=user_repository
    
    def create_user(self,email,password):
        hashed_password=make_password(password)
        user=User(email,hashed_password)
        django_user=self.user_repository.save_user(user)
        
        return django_user
    
    def email_get_user(self,email):
        user=self.user_repository.get_user(email)
        if user is None:
            raise ValueError("User not found")
    #autentificar usuarios

    def authenticate_user(self,email,password):
        user=self.user_repository.user_auth(email=email,password=password)
        if user is None:
            raise ValueError("Credenciales invalidas")
        # Determinar el tipo de usuario 
        user_type = "administrador" if user.is_superuser else "padre"

        return user,user_type
    
    def tokens_user(self,user):
        # Genera y devuelve los tokens usando JWT
        refresh=RefreshToken.for_user(user)
        return {
            'refresh': str(refresh),
            'access': str(refresh.access_token)
        }

    

    

