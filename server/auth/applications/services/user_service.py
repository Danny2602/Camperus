from auth.domain.entities.user_model import User
from auth.domain.repositories.user_port import UserPort
from Microservicios.tutor.domain.repositories.padre_port import PadrePort
from Microservicios.trabajador.domain.repositories.trabajador_port import TrabajadorPort
from rest_framework_simplejwt.tokens import RefreshToken
from Microservicios.tutor.domain.entities.padre_model import Padres
from django.contrib.auth.hashers import make_password, check_password

class UserService:
    def __init__(self, user_repository: UserPort, padre_repository: PadrePort, trabajador_repository: TrabajadorPort):
        self.user_repository = user_repository
        self.padre_repository = padre_repository
        self.trabajador_repository = trabajador_repository
    
    def create_user(self, email, password, role):
        hashed_password = make_password(password)
        user = User(email=email, password=hashed_password, role=role)
        django_user = self.user_repository.save_user(user)
        return django_user
    
    def create_register_padre(self, nombre, apellido, email, tlf, password):
        # Verificar si el correo ya está registrado
        if self.user_repository.get_user(email):
            raise ValueError("El correo ya está registrado")

        # Crear el usuario
        user = self.create_user(email, password, role='padre')
        # Crear el padre asociado
        padre = Padres(nombre, apellido, tlf, email, user=user)
        self.padre_repository.save_padre(padre)
        return user, padre

    def email_get_user(self, email):
        user = self.user_repository.get_user(email)
        if user is None:
            raise ValueError("User not found")
        return user

    def verify_email(self, email):
        user = self.user_repository.get_user(email)
        if user is None:
            raise ValueError("El correo no está registrado")
        return user.id, user.role

    def verify_password(self, user_id, password):
        user = self.user_repository.get_id(user_id)
        if user is None or not check_password(password, user.password):
            raise ValueError("Credenciales invalidas")
        
        user_type = user.role  # Devuelve el rol del usuario directamente
        
        if user_type == 'padre':
            padre_id = self.padre_repository.get_by_email(user.email)
            return user, user_type, padre_id
        elif user_type == 'trabajador':
            trabajador_id = self.trabajador_repository.get_by_email(user.email)
            return user, user_type, trabajador_id
        else:
            return user, user_type, None

    def tokens_user(self, user):
        refresh = RefreshToken.for_user(user)
        return {
            'refresh': str(refresh),
            'access': str(refresh.access_token)
        }
