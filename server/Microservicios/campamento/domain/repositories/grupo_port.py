class GrupoPort:
    def get_all(self):
        raise NotImplementedError
    def save_grupo(self,grupo):
        raise NotImplementedError
    
    def get_id(self, id):
        raise NotImplementedError
    def delete_id(self, id):
        raise NotImplementedError
    def update(self, grupo):
        raise NotImplementedError