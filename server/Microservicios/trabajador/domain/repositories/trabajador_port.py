
class TrabajadorPort:
    def get_all(self):
        raise NotImplementedError
    def save_trabajador(self, trabajador):
        raise NotImplementedError
    def get_id(self, id):
        raise NotImplementedError
    def delete_id(self, id):
        raise NotImplementedError
    def update(self, trabajador):
        raise NotImplementedError  
    def get_by_email(self, email):
        raise NotImplementedError  