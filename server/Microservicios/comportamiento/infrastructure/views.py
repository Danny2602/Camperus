import logging
from rest_framework.views import APIView
from rest_framework import generics, status
from rest_framework.response import Response
from Microservicios.comportamiento.infrastructure.serializers import EmergenciaSerializer



class EmergenciaView(APIView):
    serializer_class=EmergenciaSerializer
    
