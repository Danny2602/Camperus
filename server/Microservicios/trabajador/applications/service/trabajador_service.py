from django.db import transaction
from Microservicios.trabajador.domain.repositories.trabajador_port import TrabajadorPort
from Microservicios.trabajador.domain.entities.trabajador_model import Trabajador
from auth.applications.services.user_service import UserService
from Microservicios.campamento.domain.repositories.grupo_port import GrupoPort
from django.db import transaction
class TrabajadorService:
    def __init__(self, trabajador_repository: TrabajadorPort, user_service: UserService,grupos_repository:GrupoPort):
        self.trabajador_repository = trabajador_repository
        self.grupos_repository = grupos_repository

        self.user_service = user_service

    def get_all_trabajadores(self):
        return self.trabajador_repository.get_all()

    @transaction.atomic
    def create_trabajador(self, nombre, telefono, cargo, email, password):
        try:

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
        self.user_service.user_repository.delete_user(trabajador.user.id)


    @transaction.atomic
    def update_id_trabajador(self, id, nombre, telefono, cargo, email):
        trabajador = self.trabajador_repository.get_id(id)
        if not trabajador:
            raise ValueError("Trabajador no encontrado")
        
        trabajador.nombre = nombre
        trabajador.telefono = telefono
        trabajador.cargo = cargo
        trabajador.email = email
        self.trabajador_repository.update(trabajador)

        # Actualizar el usuario asociado
        user = trabajador.user
        user.email = email
        user.role = cargo
        self.user_service.user_repository.update_user(user)
    
    def get_by_grupos(self, trabajador_id):
        return self.grupos_repository.get_by_trabajador_id(trabajador_id)