from campamento.domain.repositories.campamento_port import CampamentoPort
from campamento.infrastructure.models import campamentodb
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
        return campamentodb.objects.get(id=id)

    def update(self, campamento):
        campamento_id=campamentodb.objects.get(id=campamento_id)

        campamentodb.nombre=campamento.nombre
        campamentodb.ubicacion=campamento.ubicacion
        campamentodb.fecha_inicio=campamento.fecha_inicio
        campamentodb.fecha_fin=campamento.fecha_fin
        campamentodb.save()