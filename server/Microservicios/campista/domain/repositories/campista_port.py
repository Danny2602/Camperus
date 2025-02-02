from abc import ABC, abstractmethod
class CampistaPort (ABC):
    @abstractmethod
    def get_all(self,page, page_size, filters=None):
        raise NotImplementedError
    @abstractmethod
    def save_campista(self,campista):
        raise NotImplementedError
    @abstractmethod
    def get_id(self, id):
        raise NotImplementedError
    @abstractmethod
    def get_by_ids(self, ids):
        raise NotImplementedError
    @abstractmethod
    def delete_id(self, id):
        raise NotImplementedError
    @abstractmethod
    def update(self, campista):
        raise NotImplementedError
    @abstractmethod
    def get_by_padre_id(self, padre_id):
        raise NotImplementedError

    @abstractmethod
    def get_by_grupo_id(self, grupo_id):
        raise NotImplementedError
