from auth.infrastructure.models import User as DjangoUser
from auth.domain.entities.user_model import User
from rest_framework_simplejwt.tokens import RefreshToken
from auth.domain.repositories.user_port import UserPort
from django.contrib.auth.hashers import check_password

class UserAdapter(UserPort):
    def save_user(self, user: User):
        django_user = DjangoUser(
            username=user.email, 
            email=user.email,
            password=user.password,
            role=user.role  # Asegúrate de pasar el campo role aquí
        )
        django_user.save()
        return django_user
    
    def get_user(self, email):
        return DjangoUser.objects.filter(email=email).first()

    def get_id(self, id):
        return DjangoUser.objects.filter(id=id)

    def user_auth(self, email, password):
        user = self.get_user(email)
        if user and check_password(password, user.password):
            return user  # La autenticación fue correcta
        return None  # Las credenciales son inválidas

    def tokens_auth(self, user):
        refresh = RefreshToken.for_user(user)
        return {
            'refresh': str(refresh),
            'access': str(refresh.access_token),
        }
    
    def delete_user(self, id):
        user = DjangoUser.objects.get(id=id)
        user.delete()  
    
    def update_user(self, user):
        user_id = DjangoUser.objects.get(id=user.id)
        user_id.email = user.email
        if user.role is not None:
            user_id.role = user.role
        user_id.save()
        return user_id
        