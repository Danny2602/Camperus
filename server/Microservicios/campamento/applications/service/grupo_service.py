from Microservicios.campamento.domain.entities.grupo_model import Grupo
from Microservicios.campamento.domain.repositories.grupo_port import GrupoPort
from Microservicios.trabajador.domain.repositories.trabajador_port import TrabajadorPort

class GrupoService:
    def __init__(self,grupo_repository:GrupoPort,trabajador_repository:TrabajadorPort):
        self.grupo_repository=grupo_repository
        self.trabajador_repository=trabajador_repository
    
    def get_all_grupos(self):
        return self.grupo_repository.get_all()
    
    def create_grupo(self,nombre,descripcion):
        grupo=Grupo(nombre,descripcion,trabajador=None)
        self.grupo_repository.save_grupo(grupo)

    def get_id_grupo(self, id):
        return self.grupo_repository.get_id(id=id)
    
    def update_id_grupo(self, id, nombre, descripcion,trabajador_id):
        trabajador = None
        if trabajador_id is not None:
            trabajador = self.trabajador_repository.get_id(trabajador_id)
            if not trabajador:
                raise ValueError(f"Trabajador con id {trabajador_id} no existe.")
        
        grupo_id=self.grupo_repository.get_id(id)
        if not grupo_id:
            raise ValueError("grupo no encontrado")
        grupo_id.nombre = nombre
        grupo_id.descripcion = descripcion
        grupo_id.trabajador=trabajador
        self.grupo_repository.update(grupo_id)

    def delete_id_grupo(self, id):
        if not self.grupo_repository.get_id(id):
            raise ValueError("Campamento no encontrado")
        self.grupo_repository.delete_id(id)
    