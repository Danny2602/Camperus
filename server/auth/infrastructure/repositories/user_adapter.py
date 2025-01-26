from auth.infrastructure.models import User as DjangoUser
from auth.domain.entities.user_model import User
from rest_framework_simplejwt.tokens import RefreshToken
from auth.domain.repositories.user_port import UserPort
from django.contrib.auth.hashers import check_password, make_password
from auth.infrastructure.signals import email_updated  # Asegúrate de importar la señal
from django.dispatch import receiver

class UserAdapter(UserPort):
    def save_user(self, user: User):
        django_user = DjangoUser(
            username=user.email, 
            email=user.email,
            password=make_password(user.password),
            role=user.role  # Asegúrate de pasar el campo role aquí
        )
        django_user.save()
        return django_user
    
    def get_user(self, email):
        return DjangoUser.objects.filter(email=email).first()

    def get_id(self, id):
        return DjangoUser.objects.filter(id=id).first()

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
        django_user = DjangoUser.objects.get(id=user.id)
        old_email = django_user.email
        django_user.email = user.email
        if user.role is not None:
            django_user.role = user.role
        django_user.save()
        
        new_email = django_user.email
        if old_email != new_email:
            email_updated.send(sender=self.__class__, old_email=old_email, new_email=new_email)
        
        return django_user

    def update_password(self, user_id, new_password):
        django_user = DjangoUser.objects.get(id=user_id)
        django_user.set_password(new_password)
        django_user.save()
        return django_user