from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.contrib.gis.geos import Point
from django.contrib.gis.db.models.functions import Distance
from django.contrib.gis.measure import D
from .models import Hospital, Doctor, AppointmentSlot
from .serializers import HospitalSerializer, DoctorSerializer, AppointmentSlotSerializer

class HospitalViewSet(viewsets.ModelViewSet):
    queryset = Hospital.objects.all()
    serializer_class = HospitalSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    @action(detail=False, methods=['get'])
    def nearby(self, request):
        lat = request.query_params.get('latitude')
        lng = request.query_params.get('longitude')
        radius = request.query_params.get('radius_km', 5)

        if not lat or not lng:
            return Response({"error": "Please provide latitude and longitude"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            user_location = Point(float(lng), float(lat), srid=4326)
            hospitals = Hospital.objects.filter(
                location__distance_lte=(user_location, D(km=radius))
            ).annotate(distance=Distance('location', user_location)).order_by('distance')
            
            serializer = self.get_serializer(hospitals, many=True)
            return Response(serializer.data)
        except ValueError:
            return Response({"error": "Invalid coordinates"}, status=status.HTTP_400_BAD_REQUEST)

class DoctorViewSet(viewsets.ModelViewSet):
    queryset = Doctor.objects.all()
    serializer_class = DoctorSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class AppointmentSlotViewSet(viewsets.ModelViewSet):
    queryset = AppointmentSlot.objects.all()
    serializer_class = AppointmentSlotSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
