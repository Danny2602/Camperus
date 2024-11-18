from auth.domain.entities.user_model import User
from auth.domain.repositories.user_port import UserPort
from django.contrib.auth.hashers import make_password
class UserService:
    def __init__(self,user_repository:UserPort):
        self.user_repository=user_repository
    
    def create_user(self,email,password):
        hashed_password=make_password(password)
        user=User(email,hashed_password)
       
        django_user=self.user_repository.save_user(user)
        
        return django_user