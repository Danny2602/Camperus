from typing import Any
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from Microservicios.trabajador.infrastructure.serializers import TrabajadorSerializer
from Microservicios.trabajador.infrastructure.repositories.trabajador_adapter import TrabajadorAdapter
from Microservicios.trabajador.applications.service.trabajador_service import TrabajadorService
from Microservicios.tutor.infrastructure.repositories.padre_adapter import PadreAdapter
from auth.applications.services.user_service import UserService
from auth.infrastructure.repositories.user_adapter import UserAdapter
from Microservicios.campamento.infrastructure.repositories.grupo_adapter import GrupoAdapter

class TrabajadorView(generics.ListAPIView):
    permission_classes = [IsAuthenticated] 

    serializer_class=TrabajadorSerializer
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.trabajador_service = TrabajadorService(TrabajadorAdapter(), UserService(UserAdapter(),PadreAdapter(),TrabajadorAdapter()),GrupoAdapter())

    def get_queryset(self):
        return self.trabajador_service.get_all_trabajadores()
    
    def post(self, request):
        data = request.data
        nombre = data.get('nombre')
        telefono = data.get('telefono')
        cargo = data.get('cargo')
        email = data.get('email')
        password = data.get('password')
        
        try:
            self.trabajador_service.create_trabajador(nombre, telefono,cargo, email, password)
            return Response({"mensaje": "Trabajador creado con exito"}, status=status.HTTP_201_CREATED)
        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
    
    def get(self, request, id=None,trabajador_id=None, **kwargs):
        if id:
            try: 
                trabajador = self.trabajador_service.get_id_trabajador(id)
                return Response({
                    "id": trabajador.id,
                    "nombre": trabajador.nombre,
                    "email": trabajador.email,
                    "telefono": trabajador.telefono,
                    "cargo": trabajador.cargo,
                    "user_id": trabajador.user.id
                }, status=status.HTTP_200_OK)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_404_NOT_FOUND)
        elif trabajador_id:
            try:
                grupos = self.trabajador_service.get_by_grupos(trabajador_id)
                grupos_data = [
                    {
                        "id": grupo.id,
                        "nombre": grupo.nombre,
                        "descripcion": grupo.descripcion,
                        "trabajador": grupo.trabajador.id,
                    } for grupo in grupos
                ]
                return Response(grupos_data, status=status.HTTP_200_OK)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_404_NOT_FOUND)
        else:
            # Obtener los parámetros de paginación de la solicitud
            page = request.query_params.get('page', 1)
            page_size = request.query_params.get('page_size', 7)
            filters = request.query_params.get('filters', '[]')
            import json
            filters = json.loads(filters)
            data, total, total_pages = self.trabajador_service.get_all_trabajadores(page=int(page), page_size=int(page_size), filters=filters)
            response_data = {
                'total': total,
                'total_pages': total_pages,
                'results': data
            }
            return Response(response_data, status=status.HTTP_200_OK)

    def delete(self, request, id=None, **kwargs):
        if id:
            try: 
                self.trabajador_service.delete_id_trabajador(id)
                return Response({"mensaje": "Trabajador eliminado con exito"}, status=status.HTTP_204_NO_CONTENT)
            except ValueError as e:
                return Response({"error": str(e)}, status=status.HTTP_404_NOT_FOUND)


    def put(self, request, id):
        data=request.data
        nombre=data.get('nombre')
        telefono=data.get('telefono')
        cargo=data.get('cargo')
        email=data.get('email')
        try: 
            self.trabajador_service.update_id_trabajador(id, nombre, telefono, cargo,email)
            return Response({"mensaje": "Trabajador actualizado con exito"}, status=status.HTTP_200_OK)
        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)


class VerifyPasswordView(APIView):
    permission_classes = [IsAuthenticated]
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.trabajador_service = TrabajadorService(TrabajadorAdapter(), UserService(UserAdapter(),PadreAdapter(),TrabajadorAdapter()),GrupoAdapter())

    def post(self, request):
        data = request.data
        user_id = data.get('user_id')
        password = data.get('password')
        try:
            self.trabajador_service.verify_password(user_id, password)
            return Response({"message": "Credenciales válidas"}, status=status.HTTP_200_OK)
        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
        
    def put(self, request, user_id=None, **kwargs):
        data = request.data
        password = data.get('new_password')
        try:
            self.trabajador_service.update_password(user_id,password)
            return Response({"mensaje": "trabajador actualizado"}, status=status.HTTP_200_OK)
        except ValueError as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)