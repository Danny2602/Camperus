from Microservicios.campamento.domain.repositories.grupo_port import GrupoPort
from Microservicios.campamento.infrastructure.models import grupodb
class GrupoAdapter(GrupoPort):
    def get_all(self):
        return grupodb.objects.all()
    
    def save_grupo(self, grupo):
        grupo_db=grupodb(
            nombre=grupo.nombre,
            descripcion=grupo.descripcion
        )
        grupo_db.save()
        return grupo_db

    def get_id(self, id):
        return grupodb.objects.get(id=id)
    
    def get_by_trabajador_id(self, trabajador_id):
        return grupodb.objects.filter(trabajador=trabajador_id)
    
    def delete_id(self, id):
        grupo_db=grupodb.objects.get(id=id)
        grupo_db.delete()

    def update(self, grupo):
        grupodb_id=grupodb.objects.get(id=grupo.id)
        
        grupodb_id.nombre=grupo.nombre
        grupodb_id.descripcion=grupo.descripcion
        grupodb_id.trabajador=grupo.trabajador if grupo.trabajador else None
        grupodb_id.save()