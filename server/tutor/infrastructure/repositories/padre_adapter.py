
from tutor.domain.respositories.padre_port import PadrePort
from tutor.infrastructure.models import padresdb
class PadreAdapter(PadrePort):
    def savePadre(self, padre):
        padres_db=padresdb(
            nombre=padre.nombre,
            apellido=padre.apellido,
            tlf=padre.tlf,
            email=padre.email,
            user=padre.user 
            
        )
        padres_db.save()

    def get_all(self):
        return padresdb.objects.all()
    
    def delete_id(self, id):
        padre_db=padresdb.objects.get(id=id)
        padre_db.delete()

    def get_id(self, id):
        return padresdb.objects.get(id=id)