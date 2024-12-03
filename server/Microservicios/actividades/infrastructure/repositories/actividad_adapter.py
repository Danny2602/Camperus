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
            descripcion=actividad.descripcion
        )
        actividades_db.save()