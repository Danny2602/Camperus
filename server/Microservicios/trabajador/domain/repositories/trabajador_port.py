from abc import ABC, abstractmethod

class TrabajadorPort(ABC):
    @abstractmethod
    def get_all(self,page,page_size,filters=None):
        raise NotImplementedError
    @abstractmethod
    def save_trabajador(self, trabajador):
        raise NotImplementedError
    @abstractmethod
    def get_id(self, id):
        raise NotImplementedError
    @abstractmethod
    def delete_id(self, id):
        raise NotImplementedError
    @abstractmethod
    def update(self, trabajador):
        raise NotImplementedError 
    @abstractmethod
    def get_by_email(self, email):
        raise NotImplementedError  
