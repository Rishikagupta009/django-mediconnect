from rest_framework import serializers
from .models import Appointment, Waitlist

class AppointmentSerializer(serializers.ModelSerializer):
    patient_email = serializers.ReadOnlyField(source='patient.email')
    doctor_name = serializers.ReadOnlyField(source='slot.doctor.name')
    
    class Meta:
        model = Appointment
        fields = '__all__'
        read_only_fields = ['patient', 'status']

class WaitlistSerializer(serializers.ModelSerializer):
    patient_email = serializers.ReadOnlyField(source='patient.email')
    doctor_name = serializers.ReadOnlyField(source='doctor.name')
    
    class Meta:
        model = Waitlist
        fields = '__all__'
        read_only_fields = ['patient']
