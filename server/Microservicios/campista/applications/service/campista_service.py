from Microservicios.campista.domain.entities.campista_model import Campista
from Microservicios.campista.domain.repositories.campista_port import CampistaPort
class CampistaService:
    def __init__(self,campista_repository:CampistaPort):
        self.campista_repository=campista_repository
    
    def get_all_campistas(self):
        return self.campista_repository.get_all()
    
    def create_campista(self,nombre,fecha_nacimiento,edad,direccion,estado):
        campista=Campista(nombre,fecha_nacimiento,edad,direccion,estado)
        self.campista_repository.save_campista(campista)
    
    def get_id_campista(self,id):
        return self.campista_repository.get_id(id)

    def delete_id_campista(self,id):
        if not self.campista_repository.get_id(id):
            raise ValueError("Campista no encontrado")
        self.campista_repository.delete_id(id)
    
    def update_id_campista(self,id,nombre,fecha_nacimiento,edad,direccion,estado):
        campista_id=self.campista_repository.get_id(id)
        if not campista_id:
            raise ValueError("Campista no encontrado")
        campista_id.nombre=nombre
        campista_id.fecha_nacimiento=fecha_nacimiento
        campista_id.edad=edad
        campista_id.direccion=direccion
        campista_id.estado=estado
        self.campista_repository.update(campista_id)