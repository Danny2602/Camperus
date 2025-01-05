from django.db import transaction
from Microservicios.trabajador.domain.repositories.trabajador_port import TrabajadorPort
from Microservicios.trabajador.domain.entities.trabajador_model import Trabajador
from auth.applications.services.user_service import UserService

class TrabajadorService:
    def __init__(self, trabajador_repository: TrabajadorPort, user_service: UserService):
        self.trabajador_repository = trabajador_repository
        self.user_service = user_service

    def get_all_trabajadores(self):
        return self.trabajador_repository.get_all()

    @transaction.atomic
    def create_trabajador(self, nombre, telefono, cargo, email, password):
        try:
            # Crear el usuario asociado con el rol de "trabajador"
            user = self.user_service.create_user(email, password, role=cargo)
            trabajador = Trabajador(nombre, telefono, cargo, email)
            self.trabajador_repository.save_trabajador(trabajador)
        except Exception as e:
            # Si ocurre un error, la transacción se revertirá automáticamente
            raise ValueError(f"Error al crear trabajador: {e}")


    def get_id_trabajador(self, id):
        return self.trabajador_repository.get_id(id)

    def delete_id_trabajador(self, id):
        if not self.trabajador_repository.get_id(id):
            raise ValueError("Trabajador no encontrado")
        self.trabajador_repository.delete_id(id)

    def update_id_trabajador(self, id, nombre, telefono, cargo):
        trabajador_id = self.trabajador_repository.get_id(id)
        if not trabajador_id:
            raise ValueError("Trabajador no encontrado")
        trabajador_id.nombre = nombre
        trabajador_id.telefono = telefono
        trabajador_id.cargo = cargo
        self.trabajador_repository.update(trabajador_id)