import re

class Trabajador:
    def __init__(self, nombre, telefono, cargo, email, user):
        self.nombre = self.normalize_name(nombre)
        self.telefono = telefono
        self.cargo = cargo
        self.email = email
        self.user = user
        self.validate()

    def validate(self):
        # Validar nombre
        if not re.match(r'^[A-Za-z\s]+$', self.nombre):
            raise ValueError("El nombre solo debe contener letras y espacios")

        # Validar teléfono
        if not re.match(r'^09\d{8}$', self.telefono):
            raise ValueError("El teléfono debe comenzar con '09' y tener 10 dígitos")

        # Validar email
        if not re.match(r'^[a-zA-Z0-9._%+-]+@gmail\.com$', self.email):
            raise ValueError("El correo electrónico debe terminar con '@gmail.com'")

        # Validar cargo
        if self.cargo not in ['consejero', 'trabajador']:
            raise ValueError("El cargo debe ser 'consejero' o 'trabajador'")

    def normalize_name(self, name):
        # Convertir cada palabra a capitalización correcta
        return ' '.join(word.capitalize() for word in name.split())