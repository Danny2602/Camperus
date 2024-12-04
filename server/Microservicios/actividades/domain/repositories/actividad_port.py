class ActividadPort:
    def get_all(self):
        raise NotImplementedError
    def save_actividad(self,actividad):
        raise NotImplementedError
    def get_id(self, id):
        raise NotImplementedError
    def delete_id(self, id):
        raise NotImplementedError
    def update(self, actividad):
        raise NotImplementedError