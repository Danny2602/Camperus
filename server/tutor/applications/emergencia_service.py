from tutor.domain.models import Emergencia
from tutor.domain.repositories.emergencia_repository import EmergenciaRepository

class EmergenciaService:
    def __init__(self,repository:EmergenciaRepository):
        self.repository=repository
        
    def create_emergencia(self,nombreContact,numeroContact,parentesco):
        nueva_emergencia=Emergencia(nombreContacto=nombreContact,numeroContacto=numeroContact,parenContacto=parentesco)
        self.repository.guardar(nueva_emergencia)
    def get_all_emergencia(self):
        return self.repository.get_all()
    def update_emergencia(self, id, nombreContact, numeroContact, parentesco):
        emergencia = self.repository.get_by_id(id)
        if not emergencia:
            raise ValueError("Emergencia no encontrada")
        emergencia.nombreContacto = nombreContact
        emergencia.numeroContacto = numeroContact
        emergencia.parenContacto = parentesco
        self.repository.update(emergencia)
        return emergencia
    def delete_emergencia(self, id):
        # Verifica que la emergencia existe antes de eliminar
        if not self.repository.get_by_id(id):
            raise ValueError("Emergencia no encontrada")
        
        self.repository.delete(id) 