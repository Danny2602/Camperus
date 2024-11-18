from django.contrib.auth.models import User as DjangoUser
from auth.domain.entities.user_model import User
from auth.domain.repositories.user_port import UserPort
import bcrypt
class UserAdapter(UserPort):
    def save_user(self, user: User):
        django_user= DjangoUser(
            username=user.email, 
            email=user.email,
            password= user.password
        )
        django_user.save()
        return django_user
    