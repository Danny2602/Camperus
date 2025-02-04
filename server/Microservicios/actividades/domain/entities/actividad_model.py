class Actividad:
    def __init__(self, nombre, fecha, hora, lugar, descripcion, grupo):
        self.nombre = nombre
        self.fecha = fecha
        self.hora = hora
        self.lugar = lugar
        self.descripcion = descripcion
        self.grupo = grupo
        self.validate()

    def validate(self):
        # Validar hora
        if not self.validar_hora(self.hora):
            raise ValueError("La hora debe estar entre las 07:00:00 AM y las 19:00:00 PM")

    @staticmethod
    def validar_hora(hora):
        hora_minima = "07:00:00"
        hora_maxima = "19:00:00"
        return hora_minima <= hora <= hora_maxima