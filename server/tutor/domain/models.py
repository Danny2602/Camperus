class Padre:
    def __init__(self,nombre,apellido,telefono,correo,familiar):
        self.nombre =nombre
        self.apellido=apellido
        self.telefono=telefono
        self.correo=correo
        self.familiar=familiar
    def __str__(self):
        return f"{self.nombre} {self.apellido} ({self.telefono}, {self.correo})"

class Emergencia:
    def __init__(self,nombreContacto,numeroContacto,parenContacto):
             
        self.nombreContacto= nombreContacto
        self.numeroContacto=numeroContacto
        self.parenContacto=parenContacto
    

