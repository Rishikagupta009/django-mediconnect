from django.db import models

class SymptomCategory(models.Model):
    name = models.CharField(max_length=255, unique=True)
    description = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.name

class Symptom(models.Model):
    category = models.ForeignKey(SymptomCategory, on_delete=models.CASCADE, related_name='symptoms')
    name = models.CharField(max_length=255, unique=True)

    def __str__(self):
        return self.name

class SpecialistMappingRule(models.Model):
    symptom = models.ForeignKey(Symptom, on_delete=models.CASCADE, related_name='mapping_rules')
    specialist_type = models.CharField(max_length=255)
    severity_match = models.CharField(max_length=50, blank=True, null=True, help_text="Optional: 'mild', 'moderate', 'severe'")
    exclusions = models.JSONField(default=list, blank=True, help_text="Conditions that invalidate this rule")

    def __str__(self):
        return f"{self.symptom.name} -> {self.specialist_type}"
