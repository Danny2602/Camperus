from campamento.domain.repositories.campista_port import CampistaPort
from campamento.infrastructure.models import campistadb

class CampistaAdapter(CampistaPort):
    def get_all(self):
        return campistadb.objects.all()

    def save_campista(self, campista):
        campista_db=campistadb(
            nombre=campista.nombre,
            fecha_nacimiento=campista.fecha_nacimiento,
            edad=campista.edad,
            direccion=campista.direccion,
            estado=campista.estado
        )
        campista_db.save()