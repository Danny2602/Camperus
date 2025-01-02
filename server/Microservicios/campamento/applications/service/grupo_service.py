from Microservicios.campamento.domain.entities.grupo_model import Grupo
from Microservicios.campamento.domain.repositories.grupo_port import GrupoPort

class GrupoService:
    def __init__(self,grupo_repository:GrupoPort):
        self.grupo_repository=grupo_repository
    
    def get_all_grupos(self):
        return self.grupo_repository.get_all()
    
    def create_grupo(self,nombre,descripcion):
        grupo=Grupo(nombre,descripcion)
        self.grupo_repository.save_grupo(grupo)

    def get_id_grupo(self, id):
        return self.grupo_repository.get_id(id=id)
    def update_id_grupo(self, id, nombre, descripcion):
        grupo_id=self.grupo_repository.get_id(id)
        if not grupo_id:
            raise ValueError("grupo no encontrado")
        grupo_id.nombre = nombre
        grupo_id.descripcion = descripcion
        self.grupo_repository.update(grupo_id)

    def delete_id_grupo(self, id):
        if not self.grupo_repository.get_id(id):
            raise ValueError("Campamento no encontrado")
        self.grupo_repository.delete_id(id)
    