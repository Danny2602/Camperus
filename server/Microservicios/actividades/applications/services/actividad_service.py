from Microservicios.actividades.domain.repositories.actividad_port import ActividadPort
from Microservicios.actividades.domain.entities.actividad_model import Actividad
from Microservicios.campamento.domain.repositories.grupo_port import GrupoPort
class ActividadService:
    def __init__(self,actividad_repository:ActividadPort,grupo_repository:GrupoPort):
        self.actividad_repository=actividad_repository
        self.grupo_repository=grupo_repository

    def get_all_actividades(self):
        return self.actividad_repository.get_all()
    
    def create_actividad(self,nombre,fecha,hora,lugar,descripcion, grupo_id):
        grupo = self.grupo_repository.get_id(grupo_id)
        actividad=Actividad(nombre,fecha,hora,lugar,descripcion,grupo)
        self.actividad_repository.save_actividad(actividad)
        return actividad
        
    def get_id_actividad(self, id):
        return self.actividad_repository.get_id(id)

    def get_actividad_grupo(self, id):
        actividades = self.actividad_repository.get_by_grupo_id(id)
        actividades_ordenadas = sorted(actividades, key=lambda x: (x.fecha, x.hora))
        return actividades_ordenadas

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