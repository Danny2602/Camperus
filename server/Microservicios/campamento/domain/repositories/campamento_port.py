class CampamentoPort:
    def get_all(self):
        raise NotImplementedError
    def save_campamento(self,campamento):
        raise NotImplementedError
    def get_id(self, id):
        raise NotImplementedError
    def delete_id(self, id):
        raise NotImplementedError
    def update(self, campamento):
        raise NotImplementedError