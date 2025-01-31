from abc import ABC, abstractmethod

class PadrePort(ABC):

    @abstractmethod
    def get_all(self, page, page_size, filters=None):
        raise NotImplementedError
    @abstractmethod
    def save_padre(self,padre):
        raise NotImplementedError
    @abstractmethod
    def get_id(self,id):
        raise NotImplementedError
    @abstractmethod
    def get_by_email(self, email):
        raise NotImplementedError
    @abstractmethod
    def delete_id(self,id):
        raise NotImplementedError
    @abstractmethod
    def update(self,padre):
        raise NotImplementedError
    