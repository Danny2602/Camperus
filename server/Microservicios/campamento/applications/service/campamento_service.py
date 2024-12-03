from Microservicios.campamento.domain.repositories.campamento_port import CampamentoPort
from Microservicios.campamento.domain.entities.campamento_model import Campamento
class CampamentoService:
    def __init__(self,campamento_repository:CampamentoPort):
        self.campamento_repository=campamento_repository

    def get_all_campamentos(self):
        return self.campamento_repository.get_all()
    
#cambios generales
    def create_campamento(self,nombre,ubicacion,fecha_inicio,fecha_fin):
        campamento=Campamento(nombre,ubicacion,fecha_inicio,fecha_fin)
        self.campamento_repository.save_campamento(campamento)

    def get_id_campamento(self, id):
        return self.campamento_repository.get_id(id)
    
    def delete_id_campamento(self, id):
        if not self.campamento_repository.get_id(id):
            raise ValueError("Campamento no encontrado")
        self.campamento_repository.delete_id(id)
    
    def update_id_campamento(self, id, nombre, ubicacion, fecha_inicio, fecha_fin):
        campamento_id=self.campamento_repository.get_id(id)
        if not campamento_id:
            raise ValueError("campamento no encontrado")
        campamento_id.nombre = nombre
        campamento_id.ubicacion = ubicacion
        campamento_id.fecha_inicio = fecha_inicio
        campamento_id.fecha_fin = fecha_fin
        self.campamento_repository.update(campamento_id)
