// ============================================================
// CyberSafe-UZ — Mock Realtime Event Generator
// Simulates WebSocket/SSE events for demo mode
// In production: replaced by actual WebSocket connection to backend
// ============================================================

import type { RealtimeEvent, AlertPriority, RealtimeEventType } from '@/types';

const MOCK_PHONE_NUMBERS = [
  '+998 90 123 45 67',
  '+998 91 234 56 78',
  '+998 93 345 67 89',
  '+998 94 456 78 90',
  '+998 95 567 89 01',
];

const MOCK_EVENTS: Array<{
  type: RealtimeEventType;
  priority: AlertPriority;
  title: string;
  message: string;
}> = [
  {
    type: 'incoming_call',
    priority: 'critical',
    title: "Xavfli qo'ng'iroq aniqlandi",
    message: "Soxta bank xodimi sifatida qo'ng'iroq qilmoqda. Darhol bloklang!",
  },
  {
    type: 'threat_detected',
    priority: 'danger',
    title: 'Yangi tahdid aniqlandi',
    message: "Bu raqam 189 marta hisobot qilingan. Phishing urinishi.",
  },
  {
    type: 'number_blocked',
    priority: 'safe',
    title: 'Raqam bloklandi',
    message: "Xavfli raqam muvaffaqiyatli bloklandi.",
  },
  {
    type: 'community_report',
    priority: 'suspicious',
    title: 'Jamiyat hisoboti',
    message: "3 ta yangi foydalanuvchi bu raqamni hisobot qildi.",
  },
  {
    type: 'score_updated',
    priority: 'safe',
    title: 'Xavfsizlik balli yangilandi',
    message: "Sizning xavfsizlik ballingiz 5 ga oshdi.",
  },
  {
    type: 'system_alert',
    priority: 'suspicious',
    title: 'Tizim ogohlantirishi',
    message: "Yangi scam kampaniyasi aniqlandi. Ehtiyot bo'ling.",
  },
];

type EventCallback = (event: RealtimeEvent) => void;

class MockRealtimeService {
  private intervalId: ReturnType<typeof setInterval> | null = null;
  private callbacks: EventCallback[] = [];
  private isRunning = false;

  subscribe(callback: EventCallback): () => void {
    this.callbacks.push(callback);
    if (!this.isRunning) {
      this.start();
    }
    return () => {
      this.callbacks = this.callbacks.filter(cb => cb !== callback);
      if (this.callbacks.length === 0) {
        this.stop();
      }
    };
  }

  private start(): void {
    this.isRunning = true;
    // Emit first event after 3 seconds
    setTimeout(() => this.emitRandomEvent(), 3000);
    // Then emit every 8–15 seconds
    this.intervalId = setInterval(() => {
      this.emitRandomEvent();
    }, 8000 + Math.random() * 7000);
  }

  private stop(): void {
    this.isRunning = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private emitRandomEvent(): void {
    const template = MOCK_EVENTS[Math.floor(Math.random() * MOCK_EVENTS.length)];
    const phone = MOCK_PHONE_NUMBERS[Math.floor(Math.random() * MOCK_PHONE_NUMBERS.length)];

    const event: RealtimeEvent = {
      id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: template.type,
      priority: template.priority,
      title: template.title,
      message: template.message,
      phoneNumber: template.type !== 'score_updated' ? phone : undefined,
      timestamp: new Date().toISOString(),
      isRead: false,
    };

    this.callbacks.forEach(cb => cb(event));
  }

  /**
   * Manually emit a specific event (for testing)
   */
  emit(event: Omit<RealtimeEvent, 'id' | 'timestamp' | 'isRead'>): void {
    const fullEvent: RealtimeEvent = {
      ...event,
      id: `evt-${Date.now()}`,
      timestamp: new Date().toISOString(),
      isRead: false,
    };
    this.callbacks.forEach(cb => cb(fullEvent));
  }
}

export const mockRealtimeService = new MockRealtimeService();
