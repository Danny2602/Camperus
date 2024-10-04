from auth.domain.models.user_model import User
from auth.domain.repositories.user_port import UserPort
class UserService:
    def __init__(self,user_repository:UserPort):
        self.user_repository=user_repository
    
    def user_create(self,email,password):
        user=User(email,password)
       
        self.user_repository.saveUser(user)
        return user