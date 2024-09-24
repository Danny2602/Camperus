from tutor.domain.repositories.emergencia_repository import EmergenciaRepository
from tutor.infrastructure.models import EmergenciaDB

class EmergenciaRepositoryImpl(EmergenciaRepository):
    # def guardar(self, emergencia):
    #     return super().guardar(emergencia)

    def guardar(self, emergencia):
        emergencia_db=EmergenciaDB(
            nombreContact=emergencia.nombreContacto,
            numeroContact=emergencia.numeroContacto,
            parentesco=emergencia.parenContacto
        )
        emergencia_db.save()

    def get_all(self):
        return EmergenciaDB.objects.all()
    

    def get_by_id(self, id):
        try:
            return EmergenciaDB.objects.get(id=id)
        except EmergenciaDB.DoesNotExist:
            return None

    def update(self, emergencia):
        try:
        # Busca la instancia existente en la base de datos
            emergencia_db = EmergenciaDB.objects.get(id=emergencia.id)
        # Actualiza los campos deseados
            emergencia_db.nombreContact = emergencia.nombreContacto
            emergencia_db.numeroContact = emergencia.numeroContacto
            emergencia_db.parentesco = emergencia.parenContacto
            # Guarda los cambios
            emergencia_db.save()
        except EmergenciaDB.DoesNotExist:
            raise ValueError("Emergencia no encontrada")
    
    def delete(self, id):
        try:
            emergencia_db = EmergenciaDB.objects.get(id=id)
            emergencia_db.delete()  # Esto eliminará la instancia de la base de datos
        except EmergenciaDB.DoesNotExist:
            raise ValueError("Emergencia no encontrada")
