from Microservicios.reglas.domain.repositories.regla_port import ReglaPort
from Microservicios.reglas.domain.entities.regla_model import Regla

class ReglaService: 
    def __init__(self,regla_repository:ReglaPort):
        self.regla_repository=regla_repository

    def get_all_reglas(self):
        return self.regla_repository.get_all()
    
    def create_regla(self,nombre,descripcion,asignado):
        regla=Regla(nombre,descripcion, asignado)
        self.regla_repository.save_regla(regla)
        
    def get_id_regla(self, id):
        return self.regla_repository.get_id(id)

    def delete_id_regla(self, id):
        if not self.regla_repository.get_id(id):
            raise ValueError("Regla no encontrada")
        self.regla_repository.delete_id(id)

    def update_id_regla(self, id, nombre, descripcion, asignado):
        regla_id=self.regla_repository.get_id(id)
        if not regla_id:
            raise ValueError("Regla no encontrada")
        regla_id.nombre=nombre
        regla_id.descripcion=descripcion
        regla_id.asignado=asignado
        self.regla_repository.update(regla_id)