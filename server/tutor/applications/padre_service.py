from tutor.domain.models import Padre
# tutor/application/padre_service.py
from tutor.domain.repositories.padre_repository import PadreRepository

class PadreService:
    def __init__(self, repository: PadreRepository):
        self.repository = repository

    def create_padre(self, nombre, apellido, telefono, correo, familiar):
        nuevo_padre = Padre(nombre=nombre, apellido=apellido, telefono=telefono, correo=correo, familiar=familiar)
        self.repository.guardar(nuevo_padre)

    def get_all_padres(self):
        return self.repository.get_all()  # Llama al método del repositorio
    
    