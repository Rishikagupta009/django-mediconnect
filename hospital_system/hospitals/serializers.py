from rest_framework import serializers
from .models import Hospital, Doctor, AppointmentSlot

class HospitalSerializer(serializers.ModelSerializer):
    average_rating = serializers.ReadOnlyField()
    
    class Meta:
        model = Hospital
        fields = '__all__'

class DoctorSerializer(serializers.ModelSerializer):
    hospital_name = serializers.ReadOnlyField(source='hospital.name')
    average_rating = serializers.ReadOnlyField()
    
    class Meta:
        model = Doctor
        fields = '__all__'

class AppointmentSlotSerializer(serializers.ModelSerializer):
    doctor_name = serializers.ReadOnlyField(source='doctor.name')
    
    class Meta:
        model = AppointmentSlot
        fields = '__all__'
