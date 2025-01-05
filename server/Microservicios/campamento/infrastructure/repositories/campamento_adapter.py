from Microservicios.campamento.domain.repositories.campamento_port import CampamentoPort
from Microservicios.campamento.infrastructure.models import campamentodb
class CampamentoAdapter(CampamentoPort):
    
    def save_campamento(self, campamento):
        campamento_db=campamentodb(
            nombre=campamento.nombre,
            ubicacion=campamento.ubicacion,
            fecha_inicio=campamento.fecha_inicio,
            fecha_fin=campamento.fecha_fin
        )
        campamento_db.save()

    def get_all(self):
        return campamentodb.objects.all()

    def delete_id(self, id):
        campamento_db=campamentodb.objects.get(id=id)
        campamento_db.delete()

    def get_id(self, id):
        try: 
            return campamentodb.objects.get(id=id)
        except campamentodb.DoesNotExist:
            return ValueError(f"Campamento con id {id} no existe.")

    def update(self, campamento):
        campamento_id=campamentodb.objects.get(id=campamento.id)

        campamento_id.nombre=campamento.nombre
        campamento_id.ubicacion=campamento.ubicacion
        campamento_id.fecha_inicio=campamento.fecha_inicio
        campamento_id.fecha_fin=campamento.fecha_fin
        campamento_id.save()