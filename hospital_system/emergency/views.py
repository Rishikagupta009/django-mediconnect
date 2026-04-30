from rest_framework import viewsets, permissions
from .models import SOSLog
from .serializers import SOSLogSerializer

class SOSLogViewSet(viewsets.ModelViewSet):
    queryset = SOSLog.objects.all()
    serializer_class = SOSLogSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        if self.request.user.is_staff:
            return SOSLog.objects.all()
        return SOSLog.objects.filter(patient=self.request.user)

    def perform_create(self, serializer):
        sos_log = serializer.save(patient=self.request.user)
        # Trigger background alert
        from hospital_system.notifications.tasks import send_sos_alert_task
        send_sos_alert_task.delay(self.request.user.email, str(sos_log.location))
