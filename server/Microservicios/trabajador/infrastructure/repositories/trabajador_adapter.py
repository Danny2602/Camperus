from Microservicios.trabajador.domain.repositories.trabajador_port import TrabajadorPort
from Microservicios.trabajador.infrastructure.models import trabajadordb

class TrabajadorAdapter(TrabajadorPort):

    def save_trabajador(sef, trabajador):
        trabajador_db=trabajadordb(
            nombre=trabajador.nombre,
            telefono=trabajador.telefono,
            cargo=trabajador.cargo,
            email=trabajador.email,
            user=trabajador.user
        )
        trabajador_db.save()

    def get_all(self):
        return trabajadordb.objects.all()
    def delete_id(self, id):

        trabajador_db=trabajadordb.objects.get(id=id)
        trabajador_db.delete()

    def get_id(self, id):
        try:
            return trabajadordb.objects.get(id=id)
        except trabajadordb.DoesNotExist:
            raise ValueError(f"Trabajador con id {id} no existe.")
    
    def update(self, trabajador):
        trabajador_id=trabajadordb.objects.get(id=trabajador.id)

        trabajador_id.nombre=trabajador.nombre
        trabajador_id.telefono=trabajador.telefono
        trabajador_id.cargo=trabajador.cargo
        trabajador_id.email=trabajador.email
        trabajador_id.save()
    
    def get_by_email(self, email):
        return trabajadordb.objects.filter(email=email).values('id').first()