from Microservicios.trabajador.domain.repositories.trabajador_port import TrabajadorPort
from Microservicios.trabajador.infrastructure.models import trabajadordb
from Microservicios.trabajador.infrastructure.serializers import TrabajadorSerializer
from django.core.paginator import Paginator, EmptyPage
from django.db.models import Q
class TrabajadorAdapter(TrabajadorPort):

    def save_trabajador(sef, trabajador):
        trabajador_db=trabajadordb(
            nombre=trabajador.nombre,
            telefono=trabajador.telefono,
            cargo=trabajador.cargo,
            email=trabajador.email,
            user=trabajador.user
        )
        trabajador_db.save()

    def get_all(self, page, page_size, filters=None):
        # Obtener todos los registros de la base de datos
        queryset = trabajadordb.objects.filter(estado='activo')


        # Aplicar filtros si existen
        if filters:
            query = Q()
            for filter in filters:
                field = filter.get('field')
                value = filter.get('value')
                operator = filter.get('operator')
                if operator == 'contains':
                    query &= Q(**{f"{field}__icontains": value})
                elif operator == 'equals':
                    query &= Q(**{f"{field}": value})
                # Agrega más operadores según sea necesario
            queryset = queryset.filter(query)

        # Paginar el queryset
        paginator = Paginator(queryset, page_size)

        try:
            # Obtener la página solicitada
            paginated_data = paginator.page(page)
        except EmptyPage:
            # Si la página no existe, devolver una lista vacía
            paginated_data = []

        # Serializar los datos paginados
        serializer = TrabajadorSerializer(paginated_data, many=True)

        return {
            "total": paginator.count,  # Total de registros
            "total_pages": paginator.num_pages,  # Total de páginas
            "data": serializer.data  # Datos de la página actual
        }
    def delete_id(self, id):
        try: 
            trabajador_db = trabajadordb.objects.get(id=id)
            if trabajador_db.grupodb_set.exists():
                raise ValueError("Trabajador tiene un grupo asignado")
            trabajador_db.estado='inactivo'
            trabajador_db.save()
            # trabajador_db=trabajadordb.objects.get(id=id)
            # trabajador_db.delete()
        except trabajadordb.DoesNotExist:
            raise ValueError("Trabajador proporcionado no existe")

    def get_id(self, id):
        try:
            return trabajadordb.objects.get(id=id)
        except trabajadordb.DoesNotExist:
            raise ValueError(f"Trabajador con id {id} no existe.")
    
    def update(self, trabajador):
        trabajador_id=trabajadordb.objects.get(id=trabajador.id)

        trabajador_id.nombre=trabajador.nombre
        trabajador_id.telefono=trabajador.telefono
        trabajador_id.cargo=trabajador.cargo
        trabajador_id.email=trabajador.email
        trabajador_id.save()
    
    def get_by_email(self, email):
        return trabajadordb.objects.filter(email=email).values('id').first()