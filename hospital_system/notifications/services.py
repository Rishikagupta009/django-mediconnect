from django.core.mail import send_mail
from django.conf import settings
from .models import NotificationLog

class NotificationService:
    @staticmethod
    def send_email(to_email, subject, body):
        """Send an email using Django's core mail system."""
        try:
            send_mail(
                subject,
                body,
                settings.DEFAULT_FROM_EMAIL,
                [to_email],
                fail_silently=False,
            )
            NotificationLog.objects.create(
                user=None, # For OTP, user might not be fully authenticated yet
                channel='email',
                message=f"Subject: {subject} | To: {to_email}",
                status='sent'
            )
            return True
        except Exception as e:
            print(f"Error sending email: {e}")
            NotificationLog.objects.create(
                user=None,
                channel='email',
                message=f"ERROR: {str(e)} | To: {to_email}",
                status='failed'
            )
            return False

    @staticmethod
    def send_sms(phone_number, message):
        """Placeholder for SMS sending (e.g., Twilio)."""
        # In a real app, integrate Twilio here
        print(f"MOCK SMS to {phone_number}: {message}")
        NotificationLog.objects.create(
            user=None,
            channel='sms',
            message=f"To: {phone_number} | Msg: {message}",
            status='sent'
        )
        return True
