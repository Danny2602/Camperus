import re

class Campista:
    def __init__(self, nombre, fecha_nacimiento, edad, direccion, estado, imagen_url, padre, grupo):
        self.nombre = self.normalize_name(nombre)
        self.fecha_nacimiento = fecha_nacimiento
        self.edad = edad
        self.direccion = direccion
        self.estado = estado
        self.imagen_url = imagen_url
        self.padre = padre
        self.grupo = grupo
        self.validate()

    def validate(self):
        # Validar nombre
        if not re.match(r'^[A-Za-z\s]+$', self.nombre):
            raise ValueError("El nombre solo debe contener letras y espacios")

    def normalize_name(self, name):
        # Convertir cada palabra a capitalización correcta
        return ' '.join(word.capitalize() for word in name.split())