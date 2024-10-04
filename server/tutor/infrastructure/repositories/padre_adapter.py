
from tutor.domain.respositories.padre_port import PadrePort
from tutor.infrastructure.models import padresdb
class PadreAdapter(PadrePort):
    def savePadre(self, padre):
        padres_db=padresdb(
            nombre=padre.nombre,
            apellido=padre.apellido,
            tlf=padre.tlf,
            email=padre.email
            
        )
        padres_db.save()

    def get_all(self):
        return padresdb.objects.all()
    
    def get_id(self, id):
        return padresdb.objects.get(id=id)