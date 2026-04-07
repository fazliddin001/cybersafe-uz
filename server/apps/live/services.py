"""
CyberSafe-UZ — Live Event Broadcasting Service
Provides synchronous and asynchronous helpers to broadcast
WebSocket events to all connected Live page clients.

Usage from Django REST views:
    from apps.live.services import broadcast_sync
    from apps.live.events import make_threat_alert_event

    broadcast_sync(make_threat_alert_event(phone, score=88))

Usage from async contexts (Channels consumers, async views):
    from apps.live.services import broadcast_async
    await broadcast_async(make_call_escalated_event(phone, 2, 91))
"""

import asyncio
from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from .consumers import LIVE_GROUP


async def broadcast_async(payload: dict) -> None:
    """Broadcast a live event payload to all connected WebSocket clients (async)."""
    channel_layer = get_channel_layer()
    if channel_layer is None:
        return
    await channel_layer.group_send(
        LIVE_GROUP,
        {"type": "live_event", "payload": payload}
    )


def broadcast_sync(payload: dict) -> None:
    """Broadcast a live event payload from synchronous Django code."""
    async_to_sync(broadcast_async)(payload)


class LiveEventService:
    """
    High-level service for broadcasting typed live events.
    Inject into Django REST views or Celery tasks.
    """

    @staticmethod
    def threat_detected(phone: str, score: int, scam_type: str = "unknown") -> None:
        from .events import make_threat_alert_event
        broadcast_sync(make_threat_alert_event(phone, score, scam_type))

    @staticmethod
    def call_escalated(phone: str, duration: int, score: int) -> None:
        from .events import make_call_escalated_event
        broadcast_sync(make_call_escalated_event(phone, duration, score))

    @staticmethod
    def blocklist_updated(count: int = 1) -> None:
        from .events import make_blocklist_updated_event
        broadcast_sync(make_blocklist_updated_event(count))

    @staticmethod
    def score_updated(new_score: int, delta: int) -> None:
        from .events import make_score_updated_event
        broadcast_sync(make_score_updated_event(new_score, delta))

    @staticmethod
    def session_warning(ip: str) -> None:
        from .events import make_session_warning_event
        broadcast_sync(make_session_warning_event(ip))


live_event_service = LiveEventService()
