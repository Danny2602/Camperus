from Microservicios.actividades.domain.repositories.actividad_port import ActividadPort
from Microservicios.actividades.infrastructure.models import actividadesdb

class ActividadAdapter(ActividadPort):
    def get_all(self):
        return actividadesdb.objects.all()
    
    def save_actividad(self, actividad):
        actividades_db=actividadesdb(
            nombre=actividad.nombre,
            fecha=actividad.fecha,
            hora=actividad.hora,
            lugar=actividad.lugar,
            descripcion=actividad.descripcion,
            grupo=actividad.grupo
        )
        actividades_db.save()
        
    def delete_id(self,id):
        actividades_db=actividadesdb.objects.get(id=id)
        actividades_db.delete()

    def get_id(self, id):
        try:
            return actividadesdb.objects.get(id=id)
        except actividadesdb.DoesNotExist:
            raise ValueError(f"Actividad con id {id} no existe.")

    def update(self, actividad):
        actividad_id=actividadesdb.objects.get(id=actividad.id)
        
        actividad_id.nombre=actividad.nombre
        actividad_id.fecha=actividad.fecha
        actividad_id.hora=actividad.hora
        actividad_id.lugar=actividad.lugar
        actividad_id.descripcion=actividad.descripcion
        actividad_id.estado=actividad.estado
        actividad_id.asignado=actividad.asignado
        actividad_id.save()
    
    def get_by_grupo_id(self, id):
        return actividadesdb.objects.filter(grupo__id=id)