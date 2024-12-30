from abc import ABC, abstractmethod

class ReglaPort(ABC):
    @abstractmethod
    def get_all(self):
        raise NotImplementedError
    @abstractmethod
    def save_regla(self,regla):
        raise NotImplementedError
    @abstractmethod
    def get_id(self, id):
        raise NotImplementedError
    @abstractmethod
    def delete_id(self, id):
        raise NotImplementedError
    @abstractmethod
    def update(self, regla):
        raise NotImplementedError