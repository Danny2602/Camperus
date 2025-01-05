from Microservicios.actividades.domain.repositories.actividad_port import ActividadPort
from Microservicios.actividades.domain.entities.actividad_model import Actividad
class ActividadService:
    def __init__(self,actividad_repository:ActividadPort):
        self.actividad_repository=actividad_repository

    def get_all_actividades(self):
        return self.actividad_repository.get_all()
    
    def create_actividad(self,nombre,fecha,hora,lugar,descripcion,estado,asignado):
        actividad=Actividad(nombre,fecha,hora,lugar,descripcion,estado,asignado)
        self.actividad_repository.save_actividad(actividad)
        return actividad
        
    def get_id_actividad(self, id):
        return self.actividad_repository.get_id(id)

    def delete_id_actividad(self, id):
        if not self.actividad_repository.get_id(id):
            raise ValueError("Actividad no encontrada")
        self.actividad_repository.delete_id(id)

    def update_id_actividad(self, id, nombre, fecha, hora, lugar, descripcion, estado, asignado):
        actividad_id=self.actividad_repository.get_id(id)
        if not actividad_id:
            raise ValueError("Actividad no encontrada")
        actividad_id.nombre=nombre
        actividad_id.fecha=fecha
        actividad_id.hora=hora
        actividad_id.lugar=lugar
        actividad_id.descripcion=descripcion
        actividad_id.estado=estado
        actividad_id.asignado=asignado
        self.actividad_repository.update(actividad_id)