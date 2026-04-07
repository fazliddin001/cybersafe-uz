"""
CyberSafe-UZ — Django Channels Live Consumer
Handles WebSocket connections for real-time threat monitoring.

ARCHITECTURE NOTE:
- Each connected client gets a unique channel name
- Events are broadcast via Redis channel layer
- Token-based authentication via query string
- Demo event generator available for testing

TRUTHFULNESS NOTE:
Real phone-call monitoring requires native mobile infrastructure.
The 2-second escalation logic here is demo simulation only.
"""

import json
import asyncio
from channels.generic.websocket import AsyncWebsocketConsumer
from channels.layers import get_channel_layer
from .events import (
    make_call_started_event,
    make_call_timer_event,
    make_call_escalated_event,
    make_threat_alert_event,
)

LIVE_GROUP = "live_monitoring"


class LiveConsumer(AsyncWebsocketConsumer):
    """
    WebSocket consumer for the Live monitoring page.
    Clients subscribe to the 'live_monitoring' group and receive
    broadcast events from the backend event service.
    """

    async def connect(self):
        # Extract token from query string for auth
        query_string = self.scope.get("query_string", b"").decode()
        token = self._extract_token(query_string)

        # TODO: Validate JWT token in production
        # user = await self._authenticate(token)
        # if not user:
        #     await self.close(code=4001)
        #     return

        self.group_name = LIVE_GROUP
        await self.channel_layer.group_add(self.group_name, self.channel_name)
        await self.accept()

        # Send connection confirmation
        await self.send(json.dumps({
            "type": "connection.status",
            "level": "safe",
            "title": "WebSocket ulandi",
            "message": "Django Channels orqali real-time monitoring faol.",
            "timestamp": self._now(),
        }))

    async def disconnect(self, close_code):
        await self.channel_layer.group_discard(self.group_name, self.channel_name)

    async def receive(self, text_data):
        """Handle messages from client (e.g., ping, subscribe to specific events)."""
        try:
            data = json.loads(text_data)
            msg_type = data.get("type")

            if msg_type == "ping":
                await self.send(json.dumps({"type": "pong", "timestamp": self._now()}))

            elif msg_type == "demo.trigger_call":
                # Demo: trigger a suspicious call sequence
                await self._run_demo_call_sequence(data.get("phone", "+998 90 123 45 67"))

        except json.JSONDecodeError:
            pass

    # ─── Group message handlers ──────────────────────────────

    async def live_event(self, event):
        """Receive event from channel layer and forward to WebSocket client."""
        await self.send(json.dumps(event["payload"]))

    # ─── Demo call sequence ──────────────────────────────────

    async def _run_demo_call_sequence(self, phone: str):
        """
        Demo: simulate a suspicious call that escalates after 2 seconds.
        In production: this logic is triggered by real telecom events
        or native mobile app callbacks.
        """
        # 1. Call started
        await self.send(json.dumps(make_call_started_event(phone)))
        await asyncio.sleep(1)

        # 2. Timer tick at 1 second
        await self.send(json.dumps(make_call_timer_event(phone, duration=1, score=70)))
        await asyncio.sleep(1)

        # 3. Timer tick at 2 seconds
        await self.send(json.dumps(make_call_timer_event(phone, duration=2, score=85)))

        # 4. Escalate — danger threshold reached
        await self.send(json.dumps(make_call_escalated_event(phone, duration=2, score=91)))

    # ─── Utilities ───────────────────────────────────────────

    def _extract_token(self, query_string: str) -> str | None:
        for part in query_string.split("&"):
            if part.startswith("token="):
                return part[6:]
        return None

    def _now(self) -> str:
        from datetime import datetime, timezone
        return datetime.now(timezone.utc).isoformat()


# ─── Broadcast helper (call from Django views/tasks) ────────

async def broadcast_live_event(payload: dict):
    """
    Broadcast a live event to all connected WebSocket clients.
    Call this from Django REST views, Celery tasks, or signal handlers.

    Example:
        await broadcast_live_event(make_threat_alert_event(phone, score=88))
    """
    channel_layer = get_channel_layer()
    await channel_layer.group_send(
        LIVE_GROUP,
        {"type": "live_event", "payload": payload}
    )
