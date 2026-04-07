// ============================================================
// CyberSafe-UZ — Live WebSocket Service
// Connects to Django Channels WebSocket backend.
// Falls back to demo mock mode when backend is unavailable.
//
// TRUTHFULNESS NOTE:
// Real phone-call monitoring is NOT possible in a web browser.
// The 2-second suspicious-call escalation is DEMO logic only.
// A production deployment requires native mobile infrastructure
// or telecom-level event sources feeding the Django backend.
// ============================================================

import { logger } from '@/lib/logger';

// ─── Live Event Types ────────────────────────────────────────

export type LiveEventType =
  | 'call.started' |'call.timer' |'call.escalated' |'call.ended' |'threat.alert' |'threat.resolved' |'notification.new' |'security.score.updated' |'session.warning' |'blocklist.updated' |'connection.status';

export type LiveThreatLevel = 'safe' | 'suspicious' | 'danger' | 'critical';

export interface LiveEvent {
  id: string;
  type: LiveEventType;
  level: LiveThreatLevel;
  title: string;
  message: string;
  phone?: string;
  duration?: number;
  score?: number;
  timestamp: string;
  data?: Record<string, unknown>;
}

export type LiveConnectionState = 'connecting' | 'connected' | 'disconnected' | 'error' | 'demo';

type LiveEventCallback = (event: LiveEvent) => void;
type LiveConnectionCallback = (state: LiveConnectionState) => void;

// ─── Django Channels WebSocket URL ──────────────────────────
// In production: wss://your-django-backend.com/ws/live/
// In demo: falls back to mock event generator
const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'wss://cybersafe-backend.example.com/ws/live/';
const DEMO_MODE = !process.env.NEXT_PUBLIC_WS_URL || process.env.NEXT_PUBLIC_WS_URL.includes('example.com');

// ─── Demo Event Templates ────────────────────────────────────

const DEMO_PHONE_NUMBERS = [
  '+998 90 123 45 67',
  '+998 91 234 56 78',
  '+998 93 345 67 89',
  '+998 94 456 78 90',
];

const DEMO_CALL_ESCALATION_PAYLOAD: Omit<LiveEvent, 'id' | 'timestamp'> = {
  type: 'call.escalated',
  level: 'danger',
  title: 'Yuqori xavf aniqlandi',
  message: "Bu raqam bank nomidan gapirayotgan bo'lishi mumkin. Qo'ng'iroqni davom ettirmang.",
  phone: '+998 90 123 45 67',
  duration: 2,
  score: 91,
};

// ─── Live Socket Service ─────────────────────────────────────

class LiveSocketService {
  private ws: WebSocket | null = null;
  private connectionState: LiveConnectionState = 'disconnected';
  private eventCallbacks: LiveEventCallback[] = [];
  private connectionCallbacks: LiveConnectionCallback[] = [];
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 3000;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private demoTimer: ReturnType<typeof setInterval> | null = null;
  private demoCallTimer: ReturnType<typeof setTimeout> | null = null;
  private demoEscalationTimer: ReturnType<typeof setTimeout> | null = null;
  private isDemoMode = DEMO_MODE;
  private activeCallPhone: string | null = null;
  private callStartTime: number | null = null;

  // ─── Public API ──────────────────────────────────────────

  connect(token?: string): void {
    if (this.connectionState === 'connected' || this.connectionState === 'connecting') return;

    this.setConnectionState('connecting');
    logger.info('[LiveSocket] Attempting connection...');

    if (this.isDemoMode) {
      this.startDemoMode();
      return;
    }

    this.connectWebSocket(token);
  }

  disconnect(): void {
    this.clearTimers();
    if (this.ws) {
      this.ws.close(1000, 'User disconnected');
      this.ws = null;
    }
    this.setConnectionState('disconnected');
    logger.info('[LiveSocket] Disconnected');
  }

  onEvent(callback: LiveEventCallback): () => void {
    this.eventCallbacks.push(callback);
    return () => {
      this.eventCallbacks = this.eventCallbacks.filter(cb => cb !== callback);
    };
  }

  onConnectionChange(callback: LiveConnectionCallback): () => void {
    this.connectionCallbacks.push(callback);
    callback(this.connectionState);
    return () => {
      this.connectionCallbacks = this.connectionCallbacks.filter(cb => cb !== callback);
    };
  }

  getConnectionState(): LiveConnectionState {
    return this.connectionState;
  }

  isDemo(): boolean {
    return this.isDemoMode;
  }

  /** Manually trigger a demo suspicious call (for testing) */
  triggerDemoCall(phone?: string): void {
    const callPhone = phone || DEMO_PHONE_NUMBERS[Math.floor(Math.random() * DEMO_PHONE_NUMBERS.length)];
    this.activeCallPhone = callPhone;
    this.callStartTime = Date.now();

    this.emit({
      type: 'call.started',
      level: 'suspicious',
      title: "Shubhali qo'ng'iroq",
      message: `${callPhone} raqamidan kiruvchi qo'ng'iroq aniqlandi. Tahlil qilinmoqda...`,
      phone: callPhone,
      duration: 0,
      score: 62,
    });

    // Timer ticks every second
    let elapsed = 0;
    const timerInterval = setInterval(() => {
      elapsed++;
      this.emit({
        type: 'call.timer',
        level: elapsed >= 2 ? 'danger' : 'suspicious',
        title: "Qo'ng'iroq davom etmoqda",
        message: `Shubhali sessiya: ${elapsed} soniya`,
        phone: callPhone,
        duration: elapsed,
        score: Math.min(62 + elapsed * 8, 95),
      });

      if (elapsed >= 2) {
        clearInterval(timerInterval);
        // Escalate after 2 seconds
        this.emit({
          ...DEMO_CALL_ESCALATION_PAYLOAD,
          phone: callPhone,
          duration: elapsed,
          score: Math.min(62 + elapsed * 8, 95),
        });
      }
    }, 1000);

    this.demoEscalationTimer = setTimeout(() => {
      clearInterval(timerInterval);
    }, 10000);
  }

  // ─── Private: Real WebSocket ─────────────────────────────

  private connectWebSocket(token?: string): void {
    try {
      const url = token ? `${WS_URL}?token=${token}` : WS_URL;
      this.ws = new WebSocket(url);

      this.ws.onopen = () => {
        logger.info('[LiveSocket] WebSocket connected to Django Channels');
        this.setConnectionState('connected');
        this.reconnectAttempts = 0;
      };

      this.ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data) as Partial<LiveEvent>;
          if (data.type) {
            this.emit(data as Omit<LiveEvent, 'id' | 'timestamp'>);
          }
        } catch (err) {
          logger.error('[LiveSocket] Failed to parse message', err);
        }
      };

      this.ws.onclose = (event) => {
        logger.warn('[LiveSocket] WebSocket closed', event.code, event.reason);
        this.ws = null;
        if (event.code !== 1000) {
          this.scheduleReconnect();
        } else {
          this.setConnectionState('disconnected');
        }
      };

      this.ws.onerror = (err) => {
        logger.error('[LiveSocket] WebSocket error — falling back to demo mode', err);
        this.ws = null;
        this.isDemoMode = true;
        this.startDemoMode();
      };
    } catch (err) {
      logger.error('[LiveSocket] Failed to create WebSocket — using demo mode', err);
      this.isDemoMode = true;
      this.startDemoMode();
    }
  }

  private scheduleReconnect(): void {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      logger.error('[LiveSocket] Max reconnect attempts reached — switching to demo mode');
      this.setConnectionState('error');
      this.isDemoMode = true;
      this.startDemoMode();
      return;
    }

    this.reconnectAttempts++;
    this.setConnectionState('connecting');
    const delay = this.reconnectDelay * Math.pow(1.5, this.reconnectAttempts - 1);
    logger.info(`[LiveSocket] Reconnecting in ${delay}ms (attempt ${this.reconnectAttempts})`);

    this.reconnectTimer = setTimeout(() => {
      this.connectWebSocket();
    }, delay);
  }

  // ─── Private: Demo Mode ──────────────────────────────────

  private startDemoMode(): void {
    this.isDemoMode = true;
    logger.info('[LiveSocket] Starting demo mode (mock WebSocket events)');

    setTimeout(() => {
      this.setConnectionState('demo');

      this.emit({
        type: 'connection.status',
        level: 'safe',
        title: 'Demo rejimi faol',
        message: 'Django Channels backend ulanganda real WebSocket ishlatiladi. Hozir demo rejimida ishlayapsiz.',
        score: 0,
      });

      // Start periodic demo events
      this.demoTimer = setInterval(() => {
        this.emitRandomDemoEvent();
      }, 12000 + Math.random() * 8000);

      // First demo call after 5 seconds
      this.demoCallTimer = setTimeout(() => {
        this.triggerDemoCall();
      }, 5000);
    }, 1200);
  }

  private emitRandomDemoEvent(): void {
    const events: Array<Omit<LiveEvent, 'id' | 'timestamp'>> = [
      {
        type: 'threat.alert',
        level: 'suspicious',
        title: 'Yangi tahdid aniqlandi',
        message: "Phishing urinishi qayd etildi. Raqam tekshirilmoqda.",
        phone: DEMO_PHONE_NUMBERS[Math.floor(Math.random() * DEMO_PHONE_NUMBERS.length)],
        score: 67,
      },
      {
        type: 'blocklist.updated',
        level: 'safe',
        title: "Bloklash ro'yxati yangilandi",
        message: "3 ta yangi xavfli raqam bloklash ro'yxatiga qo'shildi.",
        score: 0,
      },
      {
        type: 'security.score.updated',
        level: 'safe',
        title: 'Xavfsizlik balli oshdi',
        message: "Sizning xavfsizlik ballingiz 3 ga oshdi.",
        score: 81,
      },
      {
        type: 'notification.new',
        level: 'suspicious',
        title: 'Tizim ogohlantirishi',
        message: "Yangi scam kampaniyasi aniqlandi. Ehtiyot bo'ling.",
        score: 55,
      },
    ];

    const random = events[Math.floor(Math.random() * events.length)];
    this.emit(random);
  }

  // ─── Private: Emit ───────────────────────────────────────

  private emit(partial: Omit<LiveEvent, 'id' | 'timestamp'>): void {
    const event: LiveEvent = {
      ...partial,
      id: `live-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
    };
    this.eventCallbacks.forEach(cb => cb(event));
  }

  private setConnectionState(state: LiveConnectionState): void {
    this.connectionState = state;
    this.connectionCallbacks.forEach(cb => cb(state));
  }

  private clearTimers(): void {
    if (this.reconnectTimer) { clearTimeout(this.reconnectTimer); this.reconnectTimer = null; }
    if (this.demoTimer) { clearInterval(this.demoTimer); this.demoTimer = null; }
    if (this.demoCallTimer) { clearTimeout(this.demoCallTimer); this.demoCallTimer = null; }
    if (this.demoEscalationTimer) { clearTimeout(this.demoEscalationTimer); this.demoEscalationTimer = null; }
  }
}

export const liveSocketService = new LiveSocketService();
