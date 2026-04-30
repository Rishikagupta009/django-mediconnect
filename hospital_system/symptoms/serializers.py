from rest_framework import serializers
from .models import SymptomCategory, Symptom, SpecialistMappingRule

class SymptomCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = SymptomCategory
        fields = '__all__'

class SymptomSerializer(serializers.ModelSerializer):
    category_name = serializers.ReadOnlyField(source='category.name')
    
    class Meta:
        model = Symptom
        fields = '__all__'

class SpecialistMappingRuleSerializer(serializers.ModelSerializer):
    symptom_name = serializers.ReadOnlyField(source='symptom.name')
    
    class Meta:
        model = SpecialistMappingRule
        fields = '__all__'
