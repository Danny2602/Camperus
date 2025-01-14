from abc import ABC, abstractmethod
class GrupoPort(ABC):
    @abstractmethod
    def get_all(self):
        raise NotImplementedError
    @abstractmethod
    def save_grupo(self,grupo):
        raise NotImplementedError
    @abstractmethod
    def get_id(self, id):
        raise NotImplementedError
    @abstractmethod
    def delete_id(self, id):
        raise NotImplementedError
    @abstractmethod
    def update(self, grupo):
        raise NotImplementedError
    @abstractmethod
    def get_by_trabajador_id(self, trabajador_id):
        raise NotImplementedError
    