from google.oauth2 import service_account
from googleapiclient.discovery import build
from googleapiclient.http import MediaFileUpload
import os
from Microservicios.campista.domain.repositories.drive_port import DrivePort

class DriveAdapter(DrivePort):
    def __init__(self):
        SCOPES = ['https://www.googleapis.com/auth/drive.file']
        BASE_DIR = os.path.dirname(os.path.abspath(__file__))
        SERVICE_ACCOUNT_FILE = os.path.join(BASE_DIR, '../../../../server/credentials.json')

        credentials = service_account.Credentials.from_service_account_file(
            SERVICE_ACCOUNT_FILE, scopes=SCOPES)
        self.service = build('drive', 'v3', credentials=credentials)

    def upload_image(self, image_path: str, folder_id: str, unique_name: str) -> str:
        file_metadata = {
            'name': unique_name,
            'parents': [folder_id]
        }
        media = MediaFileUpload(image_path, mimetype='image/jpeg')
        file = self.service.files().create(body=file_metadata, media_body=media, fields='id').execute()
        return file.get('id')

    def set_public_permission(self, file_id: str) -> None:
        permission = {
            'type': 'anyone',
            'role': 'reader',
        }
        self.service.permissions().create(fileId=file_id, body=permission).execute()
    
    def delete_image(self, file_id: str) -> None:
        self.service.files().delete(fileId=file_id).execute()