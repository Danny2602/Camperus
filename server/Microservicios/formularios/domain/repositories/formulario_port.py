from abc import ABC, abstractmethod

class FormularioPort(ABC):
    @abstractmethod
    def get_all(self):
        raise NotImplementedError
    @abstractmethod
    def save_formulario(self, formulario):
        raise NotImplementedError
    @abstractmethod
    def get_id(self, id):
        raise NotImplementedError
    @abstractmethod
    def delete_id(self, id):
        raise NotImplementedError
    @abstractmethod
    def update(self, formulario):
        raise NotImplementedError