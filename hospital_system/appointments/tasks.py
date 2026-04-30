from celery import shared_task
from django.utils import timezone
from datetime import timedelta
from .models import Appointment

@shared_task
def send_appointment_reminders_task():
    """Task to send reminders for upcoming appointments."""
    now = timezone.now()
    tomorrow = now + timedelta(days=1)
    
    # Find appointments scheduled for tomorrow
    upcoming_appointments = Appointment.objects.filter(
        status='scheduled',
        slot__date=tomorrow.date()
    )
    
    for appointment in upcoming_appointments:
        # In a real app, send email/SMS here
        print(f"Reminder: Appointment for {appointment.patient} tomorrow at {appointment.slot.start_time}")
        
    return upcoming_appointments.count()
