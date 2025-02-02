from Microservicios.campista.domain.repositories.campista_port import CampistaPort
from Microservicios.campista.infrastructure.models import campistadb
from Microservicios.campista.infrastructure.serializers import CampistaSerializer
from django.core.paginator import Paginator, EmptyPage
from django.db.models import Q
class CampistaAdapter(CampistaPort):
    def get_all(self, page, page_size, filters=None):
        queryset = campistadb.objects.filter(grupo_id__isnull=True)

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

        # Ordenar el queryset antes de paginar
        queryset = queryset.order_by('id')

        # Paginar el queryset
        paginator = Paginator(queryset, page_size)

        try:
            # Obtener la página solicitada
            paginated_data = paginator.page(page)
        except EmptyPage:
            # Si la página no existe, devolver una lista vacía
            paginated_data = []

        # Serializar los datos paginados
        serializer = CampistaSerializer(paginated_data, many=True)

        return {
            "total": paginator.count,  # Total de registros
            "total_pages": paginator.num_pages,  # Total de páginas
            "data": serializer.data  # Datos de la página actual
        }

    def save_campista(self, campista):
        campista_db = campistadb(
            nombre=campista.nombre,
            fecha_nacimiento=campista.fecha_nacimiento,
            edad=campista.edad,
            direccion=campista.direccion,
            estado=campista.estado,
            imagen_url=campista.imagen_url,
            padre_id=campista.padre.id if campista.padre else None,  # Usar el ID del padre
            grupo=campista.grupo
        )
        campista_db.save()
        return campista_db

    def delete_id(self, id):
        campista_db = campistadb.objects.get(id=id)
        campista_db.delete()

    def get_id(self, id):
        return campistadb.objects.get(id=id)

    def get_by_padre_id(self, padre_id):
        return campistadb.objects.filter(padre__id=padre_id)

    def get_by_grupo_id(self, grupo_id):
        return campistadb.objects.filter(grupo__id=grupo_id)

    def update(self, campista):
        campista_db = campistadb.objects.get(id=campista.id)
        campista_db.nombre = campista.nombre
        campista_db.fecha_nacimiento = campista.fecha_nacimiento
        campista_db.edad = campista.edad
        campista_db.direccion = campista.direccion
        campista_db.estado = campista.estado
        campista_db.imagen_url = campista.imagen_url
        campista_db.padre_id = campista.padre.id if campista.padre else None  # Usar el ID del padre
        campista_db.grupo_id = campista.grupo.id if campista.grupo else None
        campista_db.save()

    def get_by_ids(self, ids):
        return campistadb.objects.filter(id__in=ids)