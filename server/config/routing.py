"""
CyberSafe-UZ WebSocket URL Routing
Maps WebSocket paths to Django Channels consumers.
"""

from django.urls import re_path
from apps.live.consumers import LiveConsumer

websocket_urlpatterns = [
    # Main live monitoring WebSocket
    # Frontend connects to: wss://backend.com/ws/live/
    re_path(r"ws/live/$", LiveConsumer.as_asgi()),
]
