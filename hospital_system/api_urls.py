from django.urls import path, include
from rest_framework.routers import DefaultRouter

from hospital_system.accounts.views import OTPLoginView, OTPVerifyView
from hospital_system.hospitals.views import HospitalViewSet, DoctorViewSet, AppointmentSlotViewSet
from hospital_system.symptoms.views import SymptomCategoryViewSet, SymptomViewSet, SpecialistMappingRuleViewSet
from hospital_system.appointments.views import AppointmentViewSet, WaitlistViewSet
from hospital_system.emergency.views import SOSLogViewSet
from hospital_system.chat.views import ChatRoomViewSet, ChatMessageViewSet
from hospital_system.reviews.views import ReviewViewSet

router = DefaultRouter()
router.register(r'hospitals', HospitalViewSet)
router.register(r'doctors', DoctorViewSet)
router.register(r'slots', AppointmentSlotViewSet)
router.register(r'symptom-categories', SymptomCategoryViewSet)
router.register(r'symptoms', SymptomViewSet)
router.register(r'specialist-mappings', SpecialistMappingRuleViewSet)
router.register(r'appointments', AppointmentViewSet)
router.register(r'waitlist', WaitlistViewSet)
router.register(r'sos', SOSLogViewSet)
router.register(r'chat-rooms', ChatRoomViewSet)
router.register(r'chat-messages', ChatMessageViewSet)
router.register(r'reviews', ReviewViewSet)

urlpatterns = [
    path('auth/login/', OTPLoginView.as_view(), name='otp-login'),
    path('auth/verify/', OTPVerifyView.as_view(), name='otp-verify'),
    path('', include(router.urls)),
]
