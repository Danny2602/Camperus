# tutor/infrastructure/repositories/padre_repository_impl.py
from tutor.domain.repositories.padre_repository import PadreRepository
from tutor.infrastructure.models import PadreDB

class PadreRepositoryImpl(PadreRepository):
    def guardar(self, padre):
        padre_db = PadreDB(
            nombre=padre.nombre,
            apellido=padre.apellido,
            telefono=padre.telefono,
            correo=padre.correo,
            familiar=padre.familiar
        )
        padre_db.save()

    def get_all(self):
        return PadreDB.objects.all()  # Devuelve todos los registros de la base de datos

    def get_by_id(self, id):
        
        return PadreDB.objects.get(id=id)

