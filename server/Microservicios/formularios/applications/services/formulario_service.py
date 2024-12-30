from Microservicios.formularios.domain.repositories.formulario_port import FormularioPort
from Microservicios.formularios.domain.entities.formulario_model import Formulario

class FormularioService: 
    def __init__(self, formulario_repository: FormularioPort):
        self.formulario_repository = formulario_repository
    
    def get_all_formularios(self):
        return self.formulario_repository.get_all()

    def create_formulario(self, tipo, nombre, contenido, fecha):
        formulario=Formulario(tipo, nombre, contenido, fecha)
        self.formulario_repository.save_formulario(formulario)
        return formulario
    
    def get_id_formulario(self, id):
        return self.formulario_repository.get_id(id)
    
    def delete_id_formulario(self, id):
        if not self.formulario_repository.get_id(id):
            raise ValueError("Formulario no encontrado")
        self.formulario_repository.delete_id(id)

    def update_id_formulario(self, id, tipo, nombre, contenido, fecha):
        formulario_id=self.formulario_repository.get_id(id)
        if not formulario_id:
            raise ValueError("Formulario no encontrado")
        formulario_id.tipo=tipo
        formulario_id.nombre=nombre
        formulario_id.contenido=contenido
        formulario_id.fecha=fecha
        self.formulario_repository.save_formulario(formulario_id)