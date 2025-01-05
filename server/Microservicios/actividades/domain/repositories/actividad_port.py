from abc import ABC, abstractmethod
class ActividadPort(ABC):
    @abstractmethod
    def get_all(self):
        raise NotImplementedError
    @abstractmethod
    def save_actividad(self,actividad):
        raise NotImplementedError
    @abstractmethod
    def get_id(self, id):
        raise NotImplementedError
    @abstractmethod
    def delete_id(self, id):
        raise NotImplementedError
    @abstractmethod
    def update(self, actividad):
        raise NotImplementedError
    @abstractmethod
    def get_by_grupo_id(self, id):
        raise NotImplementedError
    