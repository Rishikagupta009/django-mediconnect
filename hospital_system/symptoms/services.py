from django.db.models import Count
from .models import SpecialistMappingRule

def get_recommended_specialists(symptom_ids):
    """
    Given a list of symptom IDs, return a list of recommended specializations 
    ordered by frequency of matching symptoms.
    """
    if not symptom_ids:
        return []
        
    rules = SpecialistMappingRule.objects.filter(symptom_id__in=symptom_ids)
    
    # Simple logic: group by specialization and count matches
    recommendations = rules.values('specialist_type').annotate(
        match_count=Count('specialist_type')
    ).order_by('-match_count')
    
    return [rec['specialist_type'] for rec in recommendations]
