from celery import shared_task
from .services import NotificationService

@shared_task
def send_otp_email_task(email, otp_code):
    """Task to send OTP email."""
    subject = "Your Hospital Appointment System OTP"
    body = f"Your login OTP is: {otp_code}. It will expire in 5 minutes."
    return NotificationService.send_email(email, subject, body)

@shared_task
def send_sos_alert_task(user_email, location):
    """Task to broadcast SOS alert."""
    # In a real app, this would notify emergency contacts and nearby hospitals
    message = f"SOS Alert from {user_email} at {location}"
    # Send SMS to emergency contacts (placeholder)
    # NotificationService.send_sms("CONTACT_PHONE", message)
    print(f"SOS BROADCAST: {message}")
    return True
