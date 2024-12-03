from Microservicios.campamento.domain.entities.grupo_model import Grupo
from Microservicios.campamento.domain.repositories.grupo_port import GrupoPort

class GrupoService:
    def __init__(self,grupo_repository:GrupoPort):
        self.grupo_repository=grupo_repository
    
    def get_all_grupos(self):
        return self.grupo_repository.get_all()
    
    def create_grupo(self,nombre):
        grupo=Grupo(nombre)
        self.grupo_repository.save_grupo(grupo)