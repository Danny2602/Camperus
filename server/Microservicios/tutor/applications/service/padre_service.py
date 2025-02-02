from Microservicios.tutor.domain.repositories.padre_port import PadrePort
from django.db import transaction
from Microservicios.tutor.domain.entities.padre_model import Padres
from auth.applications.services.user_service import UserService
from django.contrib.auth.hashers import make_password, check_password

class PadreService:
    def __init__(self,padre_repository:PadrePort,user_service:UserService):
        self.padre_repository=padre_repository
        self.user_service=user_service
    
    def get_all_padres(self, page, page_size, filters=None):
        # Llamar al método del repositorio con los parámetros de paginación y filtros
        result = self.padre_repository.get_all(page, page_size, filters)
        return result["data"], result["total"], result["total_pages"]

    @transaction.atomic
    def create_padre(self, nombre, apellido, email, tlf, password):
        try:
            # Verificar si el correo ya está registrado
            if self.user_service.user_repository.get_user(email):
                raise ValueError("El correo ya está registrado")

            # Crear el usuario asociado
            user = self.user_service.create_user(email, password, role='padre')
            padre = Padres(nombre, apellido, tlf, email=email, user=user)
            padre=self.padre_repository.save_padre(padre)
            return padre

        except Exception as e:
            # Si ocurre un error, la transacción se revertirá automáticamente
            raise ValueError(f"Error al crear padre: {e}")

    def get_id_padre(self,id):
        if id:
            return self.padre_repository.get_id(id)
        else:
            raise ValueError("Padre no encontrado")
    
    @transaction.atomic
    def delete_id_padre(self,id):
        padre=self.padre_repository.get_id(id)
        if not padre:
            raise ValueError("Padre no encontrado")
        self.padre_repository.delete_id(id)
        # self.user_service.user_repository.delete_user(padre.user.id)

    @transaction.atomic
    def update_id_padre(self, id, nombre, apellido, email, tlf):
        padre_id = self.padre_repository.get_id(id)
        if not padre_id:
            raise ValueError("Padre no encontrado")
        existing_user = self.user_service.user_repository.get_user(email)
        if existing_user and existing_user.id != padre_id.user.id:
            raise ValueError("El correo ya está registrado por otro usuario")

        # Crear una instancia temporal de Padres para validar los datos
        temp_padre = Padres(nombre, apellido, tlf, email, padre_id.user)
        temp_padre.validate()  # Validar los datos actualizados

        padre_id.nombre = temp_padre.nombre
        padre_id.apellido = temp_padre.apellido
        padre_id.email = temp_padre.email
        padre_id.tlf = temp_padre.tlf
        self.padre_repository.update(padre_id)

        # Actualizar el usuario asociado
        user = padre_id.user
        user.email = email
        self.user_service.user_repository.update_user(user)

    def verify_password(self, user_id, password):
        user = self.user_service.user_repository.get_id(user_id)
        if user is None or not check_password(password, user.password):
            raise ValueError("Credenciales invalidas")
        return "Credenciales validas" 
    
    @transaction.atomic
    def update_password(self, user_id, new_password):
        self.user_service.user_repository.update_password(user_id, new_password)


    def _validar_telefono(self, tlf):
        # Simple validación de formato para demostración
        return len(tlf) == 10 and tlf.isdigit()