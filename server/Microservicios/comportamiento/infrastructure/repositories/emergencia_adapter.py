from Microservicios.comportamiento.domain.repositories.emergencia_port import EmergenciaPort
from Microservicios.comportamiento.infrastructure.models import emergenciadb
class EmergenciaAdapter(EmergenciaPort):
    def save_emergencia(self, emergencia):
        emergencia_db=emergenciadb(
        nombre=emergencia.nombre,
        telefono=emergencia.telefono,
        parentesco=emergencia.parentesco
    )
    
    def get_all(self):
        return emergenciadb.objects.all()
    
    