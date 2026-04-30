import random
from django.utils import timezone
from rest_framework import status, views
from rest_framework.response import Response
from rest_framework.authtoken.models import Token
from django.contrib.auth import get_user_model
from .serializers import OTPRequestSerializer, OTPVerifySerializer, UserSerializer

User = get_user_model()

class OTPLoginView(views.APIView):
    permission_classes = []

    def post(self, request):
        serializer = OTPRequestSerializer(data=request.data)
        if serializer.is_valid():
            email = serializer.validated_data['email']
            user, created = User.objects.get_or_create(email=email)
            
            # Mock OTP generation
            otp = str(random.randint(100000, 999999))
            user.otp_code = otp
            user.otp_created_at = timezone.now()
            user.save()
            
            # Send OTP via background task
            from hospital_system.notifications.tasks import send_otp_email_task
            send_otp_email_task.delay(email, otp)
            
            print(f"DEBUG: OTP for {email} is {otp}")
            
            return Response({"message": "OTP sent successfully"}, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class OTPVerifyView(views.APIView):
    permission_classes = []

    def post(self, request):
        serializer = OTPVerifySerializer(data=request.data)
        if serializer.is_valid():
            email = serializer.validated_data['email']
            otp_code = serializer.validated_data['otp_code']
            
            try:
                user = User.objects.get(email=email, otp_code=otp_code)
                # Check if OTP is expired (e.g., 5 minutes)
                if (timezone.now() - user.otp_created_at).total_seconds() > 300:
                    return Response({"error": "OTP expired"}, status=status.HTTP_400_BAD_REQUEST)
                
                user.is_verified = True
                user.otp_code = None
                user.save()
                
                token, _ = Token.objects.get_or_create(user=user)
                return Response({
                    "token": token.key,
                    "user": UserSerializer(user).data
                }, status=status.HTTP_200_OK)
                
            except User.DoesNotExist:
                return Response({"error": "Invalid OTP"}, status=status.HTTP_400_BAD_REQUEST)
                
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
