from django.db import transaction
from Microservicios.trabajador.domain.repositories.trabajador_port import TrabajadorPort
from Microservicios.trabajador.domain.entities.trabajador_model import Trabajador
from auth.applications.services.user_service import UserService
from Microservicios.campamento.domain.repositories.grupo_port import GrupoPort
from django.db import transaction
from django.contrib.auth.hashers import make_password, check_password

class TrabajadorService:
    def __init__(self, trabajador_repository: TrabajadorPort, user_service: UserService,grupos_repository:GrupoPort):
        self.trabajador_repository = trabajador_repository
        self.grupos_repository = grupos_repository

        self.user_service = user_service

    def get_all_trabajadores(self,page,page_size,filters=None):
        result = self.trabajador_repository.get_all(page, page_size, filters)
        return result["data"], result["total"], result["total_pages"]

    @transaction.atomic
    def create_trabajador(self, nombre, telefono, cargo, email, password):
        try:
            if not email.endswith("@gmail.com"):
                raise ValueError("El correo electrónico debe terminar con '@gmail.com'")
            if self.user_service.user_repository.get_user(email):
                raise ValueError("El correo ya está registrado")
            user = self.user_service.create_user(email, password, role=cargo)
            trabajador = Trabajador(nombre, telefono, cargo, email,user=user)
            self.trabajador_repository.save_trabajador(trabajador)
        except Exception as e:
            # Si ocurre un error, la transacción se revertirá automáticamente
            raise ValueError(f"Error al crear trabajador: {e}")


    def get_id_trabajador(self, id):
        return self.trabajador_repository.get_id(id)
    

    @transaction.atomic
    def delete_id_trabajador(self, id):
        trabajador = self.trabajador_repository.get_id(id)
        if not trabajador:
            raise ValueError("Trabajador no encontrado")

        self.trabajador_repository.delete_id(id)
        # self.user_service.user_repository.delete_user(trabajador.user.id)


    @transaction.atomic
    def update_id_trabajador(self, id, nombre, telefono, cargo, email):
        trabajador = self.trabajador_repository.get_id(id)
        if not trabajador:
            raise ValueError("Trabajador no encontrado")
        existing_user = self.user_service.user_repository.get_user(email)
        if existing_user and existing_user.id != trabajador.user.id:
            raise ValueError("El correo ya está registrado por otro usuario")

        # Crear una instancia temporal de Trabajador para validar los datos
        temp_trabajador = Trabajador(nombre, telefono, cargo, email, trabajador.user)
        temp_trabajador.validate()  # Validar los datos actualizados

        trabajador.nombre = temp_trabajador.nombre
        trabajador.telefono = temp_trabajador.telefono
        trabajador.cargo = temp_trabajador.cargo
        trabajador.email = temp_trabajador.email
        self.trabajador_repository.update(trabajador)

        # Actualizar el usuario asociado
        user = trabajador.user
        user.email = email
        user.role = cargo
        self.user_service.user_repository.update_user(user)
    
    def get_by_grupos(self, trabajador_id):
        return self.grupos_repository.get_by_trabajador_id(trabajador_id)

    def verify_password(self, user_id, password):
        user = self.user_service.user_repository.get_id(user_id)
        if user is None or not check_password(password, user.password):
            raise ValueError("Credenciales invalidas")
        return "Credenciales validas" 
    @transaction.atomic
    def update_password(self, user_id, new_password):
        self.user_service.user_repository.update_password(user_id, new_password)
