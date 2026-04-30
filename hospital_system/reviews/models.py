from django.db import models
from django.conf import settings
from hospital_system.hospitals.models import Doctor, Hospital

class Review(models.Model):
    patient = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='reviews')
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE, null=True, blank=True, related_name='reviews')
    hospital = models.ForeignKey(Hospital, on_delete=models.CASCADE, null=True, blank=True, related_name='reviews')
    rating = models.FloatField(default=0.0)
    comment = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        target = self.doctor if self.doctor else self.hospital
        return f"Review by {self.patient} for {target}"
