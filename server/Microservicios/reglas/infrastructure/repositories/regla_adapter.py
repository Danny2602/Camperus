from Microservicios.reglas.domain.repositories.regla_port import ReglaPort
from Microservicios.reglas.infrastructure.models import reglasdb

class ReglaAdapter(ReglaPort):
    def get_all(self):
        return reglasdb.objects.all()
    def save_regla(self, regla):
        reglas_db=reglasdb(
            nombre=regla.nombre,
            descripcion=regla.descripcion,
            asignado=regla.asignado
        )
        reglas_db.save()
    def delete_id(self,id):
        reglas_db=reglasdb.objects.get(id=id)
        reglas_db.delete()
    
    def get_id(self, id):
        try:
            return reglasdb.objects.get(id=id)
        except reglasdb.DoesNotExist:
            raise ValueError(f"Regla con id {id} no existe.")

    def update(self, regla):
        regla_id = reglasdb.objects.get(id=regla.id)
        
        regla_id.nombre = regla.nombre
        regla_id.descripcion = regla.descripcion
        regla_id.asignado = regla.asignado
        regla_id.save()