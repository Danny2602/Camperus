import uuid
from Microservicios.campista.domain.repositories.drive_port import DrivePort
class CampistaServiceDrive:
    def __init__(self, drive_port: DrivePort):
        self.drive_port = drive_port

    def upload_image_to_drive(self, image_path: str) -> str:
        folder_id = '1S5AKyVE-ICzugv-FUcOXrpzn6IeEHIyC'  # Reemplaza con el ID de la carpeta Fotos_campistas

        # Generar un nombre único para la imagen
        unique_name = f"campista_image_{uuid.uuid4()}.jpg"

        file_id = self.drive_port.upload_image(image_path, folder_id, unique_name)
        self.drive_port.set_public_permission(file_id)

        return f"https://drive.google.com/thumbnail?id={file_id}"

    def delete_image_from_drive(self, file_id: str) -> None:
        self.drive_port.delete_image(file_id)