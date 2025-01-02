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
            padre_id=campista.padre,
            grupo=campista.grupo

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
    
    def get_by_grupo_id(self, grupo_id):
        return campistadb.objects.filter(grupo__id=grupo_id)
    
    def update(self, campista):
        campista_db = campistadb.objects.get(id=campista.id)
        campista_db.nombre = campista.nombre
        campista_db.fecha_nacimiento = campista.fecha_nacimiento
        campista_db.edad = campista.edad
        campista_db.direccion = campista.direccion
        campista_db.estado = campista.estado
        campista_db.imagen_url = campista.imagen_url
        campista_db.padre_id = campista.padre.id if campista.padre else None
        campista_db.grupo_id = campista.grupo.id if campista.grupo else None
        campista_db.save()
    def get_by_ids(self, ids):
        return campistadb.objects.filter(id__in=ids)