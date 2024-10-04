class User:
    def __init__(self,email,password):
        self.email=email
        self.password=password
    def hash_password(self,raw_password):
        self.password=raw_password
        