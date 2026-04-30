from django.contrib.gis.db import models
from django.conf import settings
from hospital_system.hospitals.models import Hospital

class SOSLog(models.Model):
    STATUS_CHOICES = (
        ('initiated', 'Initiated'),
        ('hospital_matched', 'Hospital Matched'),
        ('resolved', 'Resolved'),
        ('false_alarm', 'False Alarm'),
    )
    patient = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='sos_logs')
    location = models.PointField(srid=4326)
    matched_hospital = models.ForeignKey(Hospital, on_delete=models.SET_NULL, null=True, blank=True, related_name='sos_logs')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='initiated')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"SOS by {self.patient} at {self.created_at}"
