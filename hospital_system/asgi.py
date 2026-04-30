"""
ASGI config for hospital_system project.

Routes HTTP traffic to Django and WebSocket traffic through
TokenAuthMiddleware → URLRouter for the chat app.
"""
import os
import django
from django.core.asgi import get_asgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'hospital_system.settings')
# Initialize Django ASGI application early to ensure the app registry is loaded
django_asgi_app = get_asgi_application()

from channels.routing import ProtocolTypeRouter, URLRouter
from hospital_system.chat.middleware import TokenAuthMiddleware
from hospital_system.chat import routing

application = ProtocolTypeRouter({
    "http": django_asgi_app,
    "websocket": TokenAuthMiddleware(
        URLRouter(
            routing.websocket_urlpatterns
        )
    ),
})
