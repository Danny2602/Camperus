from abc import ABC, abstractmethod

class DrivePort(ABC):
    @abstractmethod
    def upload_image(self, image_path: str, folder_id: str) -> str:
        pass

    @abstractmethod
    def set_public_permission(self, file_id: str) -> None:
        pass

    @abstractmethod
    def delete_image(self, file_id: str) -> None:
        pass