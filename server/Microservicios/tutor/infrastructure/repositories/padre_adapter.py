
from Microservicios.tutor.domain.repositories.padre_port import PadrePort
from Microservicios.tutor.infrastructure.models import padresdb
from django.core.paginator import Paginator, EmptyPage
from Microservicios.tutor.infrastructure.serializers import PadreSerializer
from django.db.models import Q

class PadreAdapter(PadrePort):
    def save_padre(self, padre):
        padres_db=padresdb(
            nombre=padre.nombre,
            apellido=padre.apellido,
            tlf=padre.tlf,
            email=padre.email,
            user=padre.user
        )
        padres_db.save()
        return padres_db

    def get_all(self, page, page_size, filters=None):
        # Obtener todos los registros de la base de datos
        queryset = padresdb.objects.filter(estado='activo')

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
        serializer = PadreSerializer(paginated_data, many=True)

        return {
            "total": paginator.count,  # Total de registros
            "total_pages": paginator.num_pages,  # Total de páginas
            "data": serializer.data  # Datos de la página actual
        }
    
    def delete_id(self, id):
        try:
            padre_db = padresdb.objects.get(id=id)
        
            # Verificar si el padre tiene campistas asignados
            if padre_db.campistadb_set.exists():
                raise ValueError("No se puede cambiar el estado del padre porque tiene campistas asignados.")
        
            # Cambiar el estado a 'inactivo'
            padre_db.estado = 'inactivo'
            padre_db.save()
        except padresdb.DoesNotExist:
            # Manejar el caso en que el padre no exista
            raise ValueError("El padre con el ID proporcionado no existe.")
            # padre_db=padresdb.objects.get(id=id)
            # padre_db.delete()


    def get_id(self, id):
        try:
            return padresdb.objects.get(id=id)
        except padresdb.DoesNotExist:
            raise ValueError(f"Padre con id {id} does not exist.")

    def get_by_email(self, email):
        return padresdb.objects.filter(email=email).values('id').first()

    def update(self, padre):
        padre_id=padresdb.objects.get(id=padre.id)
        padre_id.nombre=padre.nombre
        padre_id.apellido=padre.apellido
        padre_id.tlf=padre.tlf
        padre_id.email=padre.email
        padre_id.save()

    