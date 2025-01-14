
from Microservicios.tutor.domain.repositories.padre_port import PadrePort
from Microservicios.tutor.infrastructure.models import padresdb

class PadreAdapter(PadrePort):
    def save_padre(self, padre):
        padres_db=padresdb(
            nombre=padre.nombre,
            apellido=padre.apellido,
            tlf=padre.tlf,
            email=padre.email,
            user=padre.user
        )
        padres_db.save()
        return padres_db

    def get_all(self):
        return padresdb.objects.all()
    
    def delete_id(self, id):
        padre_db=padresdb.objects.get(id=id)
        padre_db.delete()


    def get_id(self, id):
        try:
            return padresdb.objects.get(id=id)
        except padresdb.DoesNotExist:
            raise ValueError(f"Padre con id {id} does not exist.")

    def get_by_email(self, email):
        return padresdb.objects.filter(email=email).values('id').first()

    def update(self, padre):
        padre_id=padresdb.objects.get(id=padre.id)
        

        padre_id.nombre=padre.nombre
        padre_id.apellido=padre.apellido
        padre_id.tlf=padre.tlf
        padre_id.email=padre.email
        padre_id.save()

    