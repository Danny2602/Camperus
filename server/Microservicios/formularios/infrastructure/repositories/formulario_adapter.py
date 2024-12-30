from Microservicios.formularios.domain.repositories.formulario_port import FormularioPort
from Microservicios.formularios.infrastructure.models import formulariodb

class FormularioAdapter(FormularioPort):
    def get_all(self):
        return formulariodb.objects.all()
    
    def save_formulario(self, formulario):
        formulario_db=formulariodb(
            tipo=formulario.tipo,
            nombre=formulario.nombre,
            contenido=formulario.contenido,
            fecha=formulario.fecha
        )
        formulario_db.save()
    
    def delete_id(self,id):
        formulario_db=formulariodb.objects.get(id=id)
        formulario_db.delete()

    def get_id(self, id):
        try:
            return formulariodb.objects.get(id=id)
        except formulariodb.DoesNotExist:
            raise ValueError(f"Formulario con id {id} no existe.")
        
    def update(self, formulario):
        formularios_id=formulariobd.objects.get(id=formulario.id)

        formularios_id.tipo=formulario.tipo
        formularios_id.nombre=formulario.nombre
        formularios_id.contenido=formulario.contenido
        formularios_id.fecha=formulario.fecha
        formularios_id.save()

