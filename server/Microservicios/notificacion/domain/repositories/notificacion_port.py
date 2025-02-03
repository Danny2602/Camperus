from abc import ABC, abstractmethod

class NotificacionPort(ABC):
    @abstractmethod
    def get_all(self, date=None):
        raise NotImplementedError
    @abstractmethod
    def save_notificacion(self, notificacion):
        raise NotImplementedError
    @abstractmethod
    def get_by_email(self, email,date=None):
        raise NotImplementedError
    @abstractmethod
    def delete_id(self, id):
        raise NotImplementedError
    @abstractmethod
    def update(self, notificacion):
        raise NotImplementedError
    @abstractmethod
    def get_by_enviado_por(self, id):
        raise NotImplementedError
    @abstractmethod
    def get_by_enviado_null(self,date=None):
        raise NotImplementedError