# CyberSafe-UZ — Django Backend Architecture

## Overview

This directory contains the Django backend for CyberSafe-UZ.
The backend uses:
- **Django REST Framework** for standard REST APIs
- **Django Channels** for real-time WebSocket events (Live module)
- **Redis** as the channel layer for Django Channels
- **PostgreSQL** for persistent data storage

## Project Structure

```
server/
├── manage.py
├── requirements.txt
├── .env.example
├── config/
│   ├── settings.py          # Django settings (DB, Redis, Channels)
│   ├── urls.py              # Root URL configuration
│   ├── asgi.py              # ASGI entry point (required for Channels)
│   ├── wsgi.py              # WSGI entry point (for non-WS requests)
│   └── routing.py           # WebSocket URL routing
├── apps/
│   ├── auths/               # OTP login, JWT auth, phone verification
│   ├── users/               # User profiles, settings
│   ├── threats/             # Threat records, risk scoring
│   ├── live/                # Django Channels consumers (WebSocket)
│   │   ├── consumers.py     # LiveConsumer WebSocket handler
│   │   ├── routing.py       # WebSocket URL patterns
│   │   ├── services.py      # Event broadcasting service
│   │   ├── events.py        # Event payload definitions
│   │   └── utils.py         # Demo event generator
│   ├── notifications/       # Notification history
│   ├── blocklist/           # Blocked numbers management
│   ├── education/           # Security tips
│   ├── banks/               # Bank connector metadata
│   └── security/            # Security score calculation
└── common/
    ├── middleware/          # Rate limiting, anti-bot
    ├── permissions/         # RBAC permission classes
    └── utils/               # Shared utilities
```

## Quick Start

### 1. Prerequisites
- Python 3.11+
- PostgreSQL 15+
- Redis 7+

### 2. Install dependencies
```bash
cd server
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 3. Configure environment
```bash
cp .env.example .env
# Edit .env with your database and Redis credentials
```

### 4. Run migrations
```bash
python manage.py migrate
```

### 5. Start Redis (required for Django Channels)
```bash
redis-server
# Or with Docker:
docker run -p 6379:6379 redis:7-alpine
```

### 6. Start the server (Daphne for ASGI/WebSocket support)
```bash
daphne -b 0.0.0.0 -p 8000 config.asgi:application
# Or with uvicorn:
uvicorn config.asgi:application --host 0.0.0.0 --port 8000
```

## WebSocket Connection

Frontend connects to:
```
wss://your-backend.com/ws/live/?token=<jwt_token>
```

Set in frontend `.env`:
```
NEXT_PUBLIC_WS_URL=wss://your-backend.com/ws/live/
```

## REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/otp/request/ | Request OTP |
| POST | /api/auth/otp/verify/ | Verify OTP + get JWT |
| GET | /api/users/profile/ | Get user profile |
| GET | /api/threats/ | List threats |
| GET/POST | /api/blocklist/ | Blocked numbers |
| GET | /api/education/tips/ | Security tips |
| GET | /api/security/score/ | Security score |
| GET | /api/notifications/ | Notification history |
| GET | /api/banks/ | Bank connector metadata |
| GET | /api/sessions/ | Active sessions |

## WebSocket Events (Django Channels)

See `server/apps/live/events.py` for full payload definitions.

| Event Type | Direction | Description |
|------------|-----------|-------------|
| call.started | Server→Client | Suspicious call detected |
| call.timer | Server→Client | Call duration tick |
| call.escalated | Server→Client | 2s escalation triggered |
| call.ended | Server→Client | Call session ended |
| threat.alert | Server→Client | New threat detected |
| threat.resolved | Server→Client | Threat resolved |
| notification.new | Server→Client | New notification |
| security.score.updated | Server→Client | Score changed |
| session.warning | Server→Client | Suspicious session |
| blocklist.updated | Server→Client | Blocklist changed |

## Demo Limitations (Truthful Notes)

> ⚠️ **IMPORTANT**: A standard web browser cannot directly monitor
> real device phone calls. The 2-second suspicious-call escalation
> is **demo simulation logic only**.
>
> Real phone-call monitoring requires:
> - Native mobile app (Android/iOS) with call screening APIs
> - Telecom-level event sources or carrier integration
> - Official agreements with mobile operators
>
> Bank integrations shown are **demo/mock only**.
> Real integration requires official API contracts, regulatory
> approval, and security review from each bank.
