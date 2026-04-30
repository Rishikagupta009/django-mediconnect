from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import SymptomCategory, Symptom, SpecialistMappingRule
from .serializers import SymptomCategorySerializer, SymptomSerializer, SpecialistMappingRuleSerializer
from .services import get_recommended_specialists

class SymptomCategoryViewSet(viewsets.ModelViewSet):
    queryset = SymptomCategory.objects.all()
    serializer_class = SymptomCategorySerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class SymptomViewSet(viewsets.ModelViewSet):
    queryset = Symptom.objects.all()
    serializer_class = SymptomSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    @action(detail=False, methods=['post'])
    def recommend_specialist(self, request):
        symptom_ids = request.data.get('symptom_ids', [])
        if not isinstance(symptom_ids, list):
            return Response({"error": "symptom_ids must be a list"}, status=status.HTTP_400_BAD_REQUEST)
            
        specialists = get_recommended_specialists(symptom_ids)
        return Response({"recommended_specializations": specialists})

class SpecialistMappingRuleViewSet(viewsets.ModelViewSet):
    queryset = SpecialistMappingRule.objects.all()
    serializer_class = SpecialistMappingRuleSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
