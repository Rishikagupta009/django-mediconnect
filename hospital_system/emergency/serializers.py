from rest_framework import serializers
from .models import SOSLog

class SOSLogSerializer(serializers.ModelSerializer):
    patient_email = serializers.ReadOnlyField(source='patient.email')
    
    class Meta:
        model = SOSLog
        fields = '__all__'
        read_only_fields = ['patient']
