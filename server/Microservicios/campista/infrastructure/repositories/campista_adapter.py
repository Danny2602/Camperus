from Microservicios.campista.domain.repositories.campista_port import CampistaPort
from Microservicios.campista.infrastructure.models import campistadb
from Microservicios.campista.domain.repositories.drive_port import DrivePort

class CampistaAdapter(CampistaPort):
    def get_all(self):
        return campistadb.objects.all()

    def save_campista(self, campista):
        campista_db=campistadb(
            nombre=campista.nombre,
            fecha_nacimiento=campista.fecha_nacimiento,
            edad=campista.edad,
            direccion=campista.direccion,
            estado=campista.estado,
            imagen_url=campista.imagen_url ,
            padre=campista.padre,

        )
        campista_db.save()
        return campista_db
    
    def delete_id(self, id):
        campista_db=campistadb.objects.get(id=id)
        campista_db.delete()

    def get_id(self, id):
        return campistadb.objects.get(id=id)
    
    def get_by_padre_id(self, padre_id):
        return campistadb.objects.filter(padre__id=padre_id)
    
    def update(self, campista):
        campista_id = campistadb.objects.get(id=campista.id)
        campista_id.nombre = campista.nombre
        campista_id.fecha_nacimiento = campista.fecha_nacimiento
        campista_id.edad = campista.edad
        campista_id.direccion = campista.direccion
        campista_id.estado = campista.estado
        campista_id.imagen_url = campista.imagen_url
        campista_id.padre = campista.padre
        campista_id.save()