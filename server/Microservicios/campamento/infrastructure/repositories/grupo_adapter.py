from Microservicios.campamento.domain.repositories.grupo_port import GrupoPort
from Microservicios.campamento.infrastructure.models import grupodb
class GrupoAdapter(GrupoPort):
    def get_all(self):
        return grupodb.objects.all()
    
    def save_grupo(self, grupo):
        grupo_db=grupodb(
            nombre=grupo.nombre
        )
        grupo_db.save()