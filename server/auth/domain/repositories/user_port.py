from abc import ABC,abstractmethod
from auth.domain.models.user_model import User
class UserPort(ABC):
    
    # guardar un nuevo usuario
    @abstractmethod
    def saveUser(self,user:User):
        "usuario registrado"
        pass

