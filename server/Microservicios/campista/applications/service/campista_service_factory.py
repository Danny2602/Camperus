# from Microservicios.campista.applications.service.campista_service import CampistaService
# from Microservicios.campista.infrastructure.repositories.campista_adapter import CampistaAdapter
# from Microservicios.tutor.applications.service.padre_service import PadreService
# from Microservicios.tutor.infrastructure.repositories.padre_adapter import PadreAdapter
# from auth.applications.services.user_service import UserService
# from auth.infrastructure.repositories.user_adapter import UserAdapter

# class CampistaServiceFactory:
#     @staticmethod
#     def create():
#         campista_adapter = CampistaAdapter()
#         padre_adapter = PadreAdapter()
#         user_adapter = UserAdapter()
#         user_service = UserService(user_adapter)
#         padre_service = PadreService(padre_adapter, user_service)
#         return CampistaService(campista_adapter, padre_service)