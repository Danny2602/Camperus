class EmergenciaRepository:
    def guardar(self, emergencia):
        raise NotImplementedError
    def get_all(self):
        raise NotImplementedError
    def get_by_id(self,id):
        raise NotImplementedError
    def update(self,emergencia):
        raise NotImplementedError
    def delete(self,id):
        raise NotImplementedError