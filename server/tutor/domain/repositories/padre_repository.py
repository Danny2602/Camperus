# tutor/domain/repositories/padre_repository.py
class PadreRepository:
    def guardar(self, padre):
        raise NotImplementedError

    def get_all(self):
        raise NotImplementedError  # Nuevo método para obtener todos los padres
