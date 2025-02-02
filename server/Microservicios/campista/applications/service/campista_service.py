from Microservicios.campista.domain.entities.campista_model import Campista
from Microservicios.campista.domain.repositories.campista_port import CampistaPort
from Microservicios.tutor.domain.repositories.padre_port import PadrePort
from Microservicios.campamento.domain.repositories.grupo_port import GrupoPort
from Microservicios.campista.applications.service.campista_service_drive import CampistaServiceDrive
import tempfile
import os
from django.db import transaction


class CampistaService:
    def __init__(self, campista_repository: CampistaPort, padre_repository: PadrePort, grupo_repository: GrupoPort, campista_service_drive: CampistaServiceDrive):
        self.campista_repository = campista_repository
        self.padre_repository = padre_repository
        self.grupo_repository = grupo_repository
        self.campista_service_drive = campista_service_drive

    def get_all_campistas(self,page, page_size, filters=None):
        result = self.campista_repository.get_all(page, page_size, filters)
        return result["data"], result["total"], result["total_pages"]

    def create_campista(self, nombre, fecha_nacimiento, edad, direccion, estado, padre_id, imagen=None):
        try:
            # Si se proporciona padre_id, obtener el objeto padre
            if padre_id is not None:
                padre = self.padre_repository.get_id(padre_id)
            else:
                # Si no se proporciona padre_id, establecer padre como None
                padre = None

            if imagen:
                with tempfile.NamedTemporaryFile(delete=False) as temp_file:
                    for chunk in imagen.chunks():
                        temp_file.write(chunk)
                    temp_file_path = temp_file.name
                imagen_url = self.campista_service_drive.upload_image_to_drive(temp_file_path)
                os.remove(temp_file_path)  # Eliminar el archivo temporal después de subirlo
            else:
                imagen_url = None

            campista = Campista(nombre, fecha_nacimiento, edad, direccion, estado, imagen_url, padre, None)
            campista = self.campista_repository.save_campista(campista)
            return campista
        except ValueError as e:
            raise ValueError(f"Error al crear campista: {e}")

    def get_id_campista(self, id):
        return self.campista_repository.get_id(id)

    def get_campistas_padre(self, padre_id):
        return self.campista_repository.get_by_padre_id(padre_id)

    def get_campistas_grupo(self, grupo_id):
        return self.campista_repository.get_by_grupo_id(grupo_id)

    def delete_id_campista(self, id):
        campista = self.campista_repository.get_id(id)
        if not campista:
            raise ValueError("Campista no encontrado")

        # Eliminar la imagen asociada si existe
        if campista.imagen_url:
            file_id = campista.imagen_url.split('id=')[-1]
            self.campista_service_drive.delete_image_from_drive(file_id)

        self.campista_repository.delete_id(id)

    @transaction.atomic
    def update_id_campista(self, id, nombre, fecha_nacimiento, edad, direccion, estado, padre_id, imagen=None):
        campista_id = self.campista_repository.get_id(id)
        if not campista_id:
            raise ValueError("Campista no encontrado")

        # Actualizar la imagen si se proporciona una nueva
        if imagen:
            # Eliminar la imagen antigua si existe
            if campista_id.imagen_url:
                old_file_id = campista_id.imagen_url.split('id=')[-1]
                self.campista_service_drive.delete_image_from_drive(old_file_id)

            # Subir la nueva imagen
            with tempfile.NamedTemporaryFile(delete=False) as temp_file:
                for chunk in imagen.chunks():
                    temp_file.write(chunk)
                temp_file_path = temp_file.name
            new_imagen_url = self.campista_service_drive.upload_image_to_drive(temp_file_path)
            os.remove(temp_file_path)  # Eliminar el archivo temporal después de subirlo
        else:
            new_imagen_url = campista_id.imagen_url

        # Crear una instancia temporal de Campista para validar los datos
        temp_campista = Campista(nombre, fecha_nacimiento, edad, direccion, estado, new_imagen_url, campista_id.padre, campista_id.grupo)
        temp_campista.validate()  # Validar los datos actualizados

        campista_id.nombre = temp_campista.nombre
        campista_id.fecha_nacimiento = temp_campista.fecha_nacimiento
        campista_id.edad = temp_campista.edad
        campista_id.direccion = temp_campista.direccion
        campista_id.estado = temp_campista.estado
        campista_id.imagen_url = temp_campista.imagen_url
        campista_id.padre = self.padre_repository.get_id(padre_id) if padre_id else None

        self.campista_repository.update(campista_id)

    def update_campista_grupos(self, campista_ids, grupo_id):
        campistas = self.campista_repository.get_by_ids(campista_ids)
        grupo = self.grupo_repository.get_id(grupo_id) if grupo_id is not None else None
        for campista in campistas:
            campista.grupo = grupo
            self.campista_repository.update(campista)