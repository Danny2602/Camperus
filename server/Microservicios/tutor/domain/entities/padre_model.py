import re

class Padres:
    def __init__(self, nombre, apellido, tlf, email, user):
        self.nombre = self.normalize_name(nombre)
        self.apellido = self.normalize_name(apellido)
        self.tlf = tlf
        self.email = email
        self.user = user
        self.validate()

    def validate(self):
        # Validar nombre y apellido
        if not self.nombre.isalpha() or not self.apellido.isalpha():
            raise ValueError("El nombre y el apellido solo deben contener letras")

        # Validar teléfono
        if not re.match(r'^09\d{8}$', self.tlf):
            raise ValueError("El teléfono debe comenzar con '09' y tener 10 dígitos")

        # Validar email
        if not re.match(r'^[a-zA-Z0-9._%+-]+@gmail\.com$', self.email):
            raise ValueError("El correo electrónico debe terminar con '@gmail.com'")

    def normalize_name(self, name):
        # Convertir la primera letra a mayúscula y el resto a minúscula
        return name.capitalize()