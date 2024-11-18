from abc import ABC,abstractmethod
from auth.domain.entities.user_model import User
class UserPort(ABC):
    
    # guardar un nuevo usuario
    @abstractmethod
    def save_user(self,user:User):
        "usuario registrado"
        pass

