"""
CyberSafe-UZ — Live Event Payload Definitions
Factory functions for all WebSocket event types.

These payloads are sent from Django Channels consumers to frontend clients.
The frontend liveSocket.ts service parses these and updates UI state.
"""

from datetime import datetime, timezone


def _now() -> str:
    return datetime.now(timezone.utc).isoformat()


def make_call_started_event(phone: str, score: int = 62) -> dict:
    """
    Emitted when a suspicious incoming call is detected.
    In production: triggered by native mobile app or telecom event.
    In demo: triggered manually via WebSocket message.
    """
    return {
        "type": "call.started",
        "level": "suspicious",
        "title": "Shubhali qo'ng'iroq",
        "message": f"{phone} raqamidan kiruvchi qo'ng'iroq aniqlandi. Tahlil qilinmoqda...",
        "phone": phone,
        "duration": 0,
        "score": score,
        "timestamp": _now(),
    }


def make_call_timer_event(phone: str, duration: int, score: int) -> dict:
    """Emitted every second while a suspicious call is active."""
    return {
        "type": "call.timer",
        "level": "danger" if duration >= 2 else "suspicious",
        "title": "Qo'ng'iroq davom etmoqda",
        "message": f"Shubhali sessiya: {duration} soniya",
        "phone": phone,
        "duration": duration,
        "score": score,
        "timestamp": _now(),
    }


def make_call_escalated_event(phone: str, duration: int, score: int) -> dict:
    """
    Emitted when a suspicious call exceeds the 2-second threshold
    and risk score is high enough to trigger danger escalation.

    DEMO NOTE: In a real deployment, this threshold and score are
    determined by backend ML models and telecom event data.
    """
    return {
        "type": "call.escalated",
        "level": "danger",
        "title": "Yuqori xavf aniqlandi",
        "message": "Bu raqam bank nomidan gapirayotgan bo'lishi mumkin. Qo'ng'iroqni davom ettirmang.",
        "phone": phone,
        "duration": duration,
        "score": score,
        "timestamp": _now(),
    }


def make_call_ended_event(phone: str) -> dict:
    return {
        "type": "call.ended",
        "level": "safe",
        "title": "Qo'ng'iroq yakunlandi",
        "message": f"{phone} bilan qo'ng'iroq sessiyasi yopildi.",
        "phone": phone,
        "timestamp": _now(),
    }


def make_threat_alert_event(phone: str, score: int = 75, scam_type: str = "unknown") -> dict:
    return {
        "type": "threat.alert",
        "level": "danger" if score >= 75 else "suspicious",
        "title": "Yangi tahdid aniqlandi",
        "message": f"Bu raqam {score}% xavf darajasida. Tur: {scam_type}",
        "phone": phone,
        "score": score,
        "timestamp": _now(),
    }


def make_threat_resolved_event(phone: str) -> dict:
    return {
        "type": "threat.resolved",
        "level": "safe",
        "title": "Tahdid bartaraf etildi",
        "message": f"{phone} uchun tahdid holati yopildi.",
        "phone": phone,
        "timestamp": _now(),
    }


def make_blocklist_updated_event(count: int = 1) -> dict:
    return {
        "type": "blocklist.updated",
        "level": "safe",
        "title": "Bloklash ro'yxati yangilandi",
        "message": f"{count} ta yangi raqam bloklash ro'yxatiga qo'shildi.",
        "timestamp": _now(),
    }


def make_score_updated_event(new_score: int, delta: int) -> dict:
    return {
        "type": "security.score.updated",
        "level": "safe",
        "title": "Xavfsizlik balli yangilandi",
        "message": f"Sizning xavfsizlik ballingiz {'+' if delta >= 0 else ''}{delta} ga o'zgardi. Yangi ball: {new_score}",
        "score": new_score,
        "timestamp": _now(),
    }


def make_session_warning_event(ip: str) -> dict:
    return {
        "type": "session.warning",
        "level": "suspicious",
        "title": "Shubhali sessiya",
        "message": f"Yangi kirish aniqlandi: {ip}. Siz emasligingizni tekshiring.",
        "timestamp": _now(),
    }


def make_notification_event(title: str, message: str, level: str = "suspicious") -> dict:
    return {
        "type": "notification.new",
        "level": level,
        "title": title,
        "message": message,
        "timestamp": _now(),
    }
