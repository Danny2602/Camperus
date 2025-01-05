from Microservicios.tutor.domain.repositories.padre_port import PadrePort
from auth.domain.repositories.user_port import UserPort
from Microservicios.tutor.domain.entities.padre_model import Padres
from auth.applications.services.user_service import UserService
class PadreService:
    def __init__(self,padre_repository:PadrePort,user_service:UserService):
        self.padre_repository=padre_repository
        self.user_service=user_service
    
    def get_all_padres(self):
        return self.padre_repository.get_all()

    def create_padre(self, nombre, apellido, email, tlf, password):
        if not self._validar_telefono(tlf):
            raise ValueError("Número de teléfono no válido")
        # Crear el usuario asociado
        user = self.user_service.create_user(email, password, role='padre')
        padre = Padres(nombre=nombre, apellido=apellido, tlf=tlf, email=email, user=user)
        self.padre_repository.save_padre(padre)
        return padre
    
    def get_id_padre(self,id):
        if id:
            return self.padre_repository.get_id(id)
        else:
            raise ValueError("Padre no encontrado")
    
    
    def delete_id_padre(self,id):
        if not self.padre_repository.get_id(id):
            raise ValueError("Padre no encontrado")
        self.padre_repository.delete_id(id)

    def update_id_padre(self,id,nombre,apellido,email,tlf):
        padre_id=self.padre_repository.get_id(id)
        if not padre_id:
            raise ValueError("Padre no encontrado")
        padre_id.nombre=nombre
        padre_id.apellido=apellido
        padre_id.email=email
        padre_id.tlf=tlf
        self.padre_repository.update(padre_id)

    def _validar_telefono(self, tlf):
        # Simple validación de formato para demostración
        return len(tlf) == 10 and tlf.isdigit()