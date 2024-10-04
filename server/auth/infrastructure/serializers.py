from rest_framework import serializers
from django.contrib.auth.models import User as DjangUser
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model=DjangUser
        fields=['email','password']