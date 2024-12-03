from Microservicios.comportamiento.domain.entities.emergencia_model import Emergencias
from Microservicios.comportamiento.domain.repositories.emergencia_port import EmergenciaPort

class EmergenciaService():
    def __init__(self,emergencia_repository:EmergenciaPort):
        self.emergencia_repository=emergencia_repository

    def get_all_emergencias(self):
        return self.emergencia_repository.get_all()
    
    def create_emergencia(self,nombre,telefono,parentesco):
        emergencia=Emergencias(nombre,telefono,parentesco)
        self.emergencia_repository.save_emergencia(emergencia)
    