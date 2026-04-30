from django.contrib.gis.db import models

class Hospital(models.Model):
    name = models.CharField(max_length=255)
    location = models.PointField(srid=4326) # WGS 84
    rating = models.FloatField(default=0.0)
    open_status = models.BooleanField(default=True)
    specialties = models.JSONField(default=list)
    meta = models.JSONField(default=dict, blank=True)

    def __str__(self):
        return self.name

    @property
    def average_rating(self):
        from django.db.models import Avg
        avg = self.reviews.aggregate(Avg('rating'))['rating__avg']
        return round(avg, 1) if avg else 0.0

class Doctor(models.Model):
    hospital = models.ForeignKey(Hospital, on_delete=models.CASCADE, related_name='doctors')
    name = models.CharField(max_length=255)
    qualification = models.CharField(max_length=255)
    experience_years = models.PositiveIntegerField(default=0)
    rating = models.FloatField(default=0.0)
    specialties = models.JSONField(default=list)
    photo_url = models.URLField(max_length=500, blank=True, null=True)

    def __str__(self):
        return f"{self.name} at {self.hospital.name}"

    @property
    def average_rating(self):
        from django.db.models import Avg
        avg = self.reviews.aggregate(Avg('rating'))['rating__avg']
        return round(avg, 1) if avg else 0.0

class AppointmentSlot(models.Model):
    STATUS_CHOICES = (
        ('available', 'Available'),
        ('booked', 'Booked'),
        ('locked', 'Locked'),
        ('cancelled', 'Cancelled')
    )
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE, related_name='appointment_slots')
    date = models.DateField()
    start_time = models.TimeField()
    duration = models.PositiveIntegerField(help_text="Duration in minutes", default=30)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='available')
    metadata = models.JSONField(default=dict, blank=True)

    def __str__(self):
        return f"{self.doctor.name} - {self.date} {self.start_time}"
