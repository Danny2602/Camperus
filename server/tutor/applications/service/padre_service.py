from tutor.domain.respositories.padre_port import PadrePort
from tutor.domain.models.padre_model import Padres
class PadreService:
    def __init__(self,padre_repository:PadrePort):
        self.padre_repository=padre_repository
    
    def get_all_padres(self):
        return self.padre_repository.get_all()

    def padre_create(self,nombre,apellido,email,tlf):
        padre=Padres(nombre,apellido,tlf,email)
        self.padre_repository.savePadre(padre)
        
    def get_id_padre(self,id):
       return self.padre_repository.get_id(id)
