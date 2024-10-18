
from tutor.domain.repositories.padre_port import PadrePort
from tutor.infrastructure.models import padresdb
from auth.infrastructure.repositories.user_adapter import UserAdapter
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
    
    def update(self, padre):
        padre_id=padresdb.objects.get(id=padre.id)

        padre_id.nombre=padre.nombre
        padre_id.apellido=padre.apellido
        padre_id.tlf=padre.tlf
        padre_id.email=padre.email
        padre_id.save()