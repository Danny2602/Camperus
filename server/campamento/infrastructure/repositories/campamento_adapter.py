from campamento.domain.repositories.campamento_port import CampamentoPort
from campamento.infrastructure.models import campamentodb
class CampamentoAdapter(CampamentoPort):
    def get_all(self):
        return campamentodb.objects.all()
    
    def save_campamento(self, campamento):
        campamento_db=campamentodb(
            nombre=campamento.nombre,
            ubicacion=campamento.ubicacion,
            fecha_inicio=campamento.fecha_inicio,
            fecha_fin=campamento.fecha_fin
        )
        campamento_db.save()