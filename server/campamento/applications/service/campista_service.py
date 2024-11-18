from campamento.domain.entities.campista_model import Campista
from campamento.domain.repositories.campista_port import CampistaPort
class CampistaService:
    def __init__(self,campista_repository:CampistaPort):
        self.campista_repository=campista_repository
    
    def get_all_campista(self):
        return self.campista_repository.get_all()
    
    def create_campista(self,nombre,fecha_nacimiento,edad,direccion,estado):
        campista=Campista(nombre,fecha_nacimiento,edad,direccion,estado)
        self.campista_repository.save_campista(campista)