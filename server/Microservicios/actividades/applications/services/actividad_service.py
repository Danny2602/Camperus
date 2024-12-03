from Microservicios.actividades.domain.repositories.actividad_port import ActividadPort
from Microservicios.actividades.domain.entities.actividad_model import Actividad
class ActividadService:
    def __init__(self,actividad_repository:ActividadPort):
        self.actividad_repository=actividad_repository

    def get_all_actividades(self):
        return self.actividad_repository.get_all()
    
    def create_actividad(self,nombre,fecha,hora,lugar,descripcion):
        actividad=Actividad(nombre,fecha,hora,lugar,descripcion)
        self.actividad_repository.save_actividad(actividad)