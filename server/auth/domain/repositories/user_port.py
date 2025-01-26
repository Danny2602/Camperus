from abc import ABC,abstractmethod
from auth.domain.entities.user_model import User
class UserPort(ABC):
    
    # guardar un nuevo usuario
    @abstractmethod
    def save_user(self,user:User):
        "usuario registrado"
        pass
    
    @abstractmethod
    def get_user(self,email):
        pass
    @abstractmethod
    def get_id(self,id):
        pass
    
    @abstractmethod
    def user_auth(self, email, password):
        pass
    @abstractmethod
    def tokens_auth(self,user):
        pass
    @abstractmethod
    def delete_user(self,id):
        pass
    @abstractmethod    
    def update_user(self,user):
        pass
    
    def update_password(self, user_id, new_password):
        pass