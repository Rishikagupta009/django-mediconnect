from django.db import models
from django.conf import settings
from hospital_system.hospitals.models import AppointmentSlot, Doctor

class Appointment(models.Model):
    STATUS_CHOICES = (
        ('scheduled', 'Scheduled'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
        ('no_show', 'No Show'),
    )
    
    slot = models.OneToOneField(AppointmentSlot, on_delete=models.CASCADE, related_name='appointment')
    patient = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='appointments')
    problem_categories = models.JSONField(default=list, help_text="List of symptom categories identified")
    severity = models.CharField(max_length=50, blank=True, null=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='scheduled')
    booked_at = models.DateTimeField(auto_now_add=True)
    metadata = models.JSONField(default=dict, blank=True)

    def save(self, *args, **kwargs):
        if not self.pk: # New appointment
            if self.slot.status != 'available':
                raise ValueError("Slot is not available for booking")
            
            # Mark slot as booked
            self.slot.status = 'booked'
            self.slot.save()
            
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Appointment for {self.patient} at {self.slot}"

class Waitlist(models.Model):
    patient = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='waitlist_entries')
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE, related_name='waitlist_entries')
    priority = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.patient} waiting for {self.doctor}"
