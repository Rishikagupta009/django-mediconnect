from rest_framework import viewsets, permissions
from .models import Appointment, Waitlist
from .serializers import AppointmentSerializer, WaitlistSerializer

class AppointmentViewSet(viewsets.ModelViewSet):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # Users can only see their own appointments
        if self.request.user.is_staff:
            return Appointment.objects.all()
        return Appointment.objects.filter(patient=self.request.user)

    def perform_create(self, serializer):
        from django.db import transaction
        from rest_framework import serializers
        from hospital_system.hospitals.models import AppointmentSlot
        
        slot_id = self.request.data.get('slot')
        if not slot_id:
            raise serializers.ValidationError("Slot ID is required")

        try:
            with transaction.atomic():
                # Lock the slot row
                slot = AppointmentSlot.objects.select_for_update().get(id=slot_id)
                if slot.status != 'available':
                    raise serializers.ValidationError("Slot is no longer available for booking")
                
                # The serializer will call save(), which triggers the model's save() where the slot status is updated.
                # However, since the model's save() doesn't know about the lock, it's better to update the slot here or trust the model.
                # Since the slot is locked in this transaction, the model's save() will be safe.
                serializer.save(patient=self.request.user)
                
        except AppointmentSlot.DoesNotExist:
            raise serializers.ValidationError("Invalid slot ID")
        except ValueError as e:
            raise serializers.ValidationError(str(e))

class WaitlistViewSet(viewsets.ModelViewSet):
    queryset = Waitlist.objects.all()
    serializer_class = WaitlistSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        if self.request.user.is_staff:
            return Waitlist.objects.all()
        return Waitlist.objects.filter(patient=self.request.user)

    def perform_create(self, serializer):
        serializer.save(patient=self.request.user)
