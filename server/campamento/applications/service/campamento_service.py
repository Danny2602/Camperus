from campamento.domain.repositories.campamento_port import CampamentoPort
from campamento.domain.entities.campamento_model import Campamento
class CampamentoService:
    def __init__(self,campamento_repository:CampamentoPort):
        self.campamento_repository=campamento_repository

    def get_all_campamentos(self):
        return self.campamento_repository.get_all()
    
#cambios generales
    def create_campamento(self,nombre,ubicacion,fecha_inicio,fecha_fin):
        campamento=Campamento(nombre,ubicacion,fecha_inicio,fecha_fin)
        self.campamento_repository.save_campamento(campamento)