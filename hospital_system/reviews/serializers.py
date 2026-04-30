from rest_framework import serializers
from .models import Review

class ReviewSerializer(serializers.ModelSerializer):
    patient_email = serializers.ReadOnlyField(source='patient.email')
    
    class Meta:
        model = Review
        fields = '__all__'
        read_only_fields = ('patient',)

    def validate(self, data):
        """Ensure only one of doctor or hospital is reviewed, and not both."""
        if not data.get('doctor') and not data.get('hospital'):
            raise serializers.ValidationError("Review must target either a doctor or a hospital.")
        if data.get('doctor') and data.get('hospital'):
            raise serializers.ValidationError("Review cannot target both a doctor and a hospital at once.")
        return data
