'use client';
import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';

export type ToastType = 'threat' | 'community-block' | 'danger-report' | 'info';

export interface ToastData {
  id?: string;
  type: ToastType;
  title: string;
  message: string;
  number?: string;
}

interface ToastContextValue {
  addToast: (toast: ToastData) => void;
  soundEnabled: boolean;
  toggleSound: () => void;
}

const ToastContext = createContext<ToastContextValue>({
  addToast: () => {},
  soundEnabled: true,
  toggleSound: () => {},
});

export function useToast() {
  return useContext(ToastContext);
}

interface ActiveToast extends ToastData {
  id: string;
  progress: number;
}

const TOAST_COLORS: Record<ToastType, { border: string; bg: string; icon: string; color: string }> = {
  threat: { border: 'rgba(255,77,94,0.5)', bg: 'rgba(255,77,94,0.08)', icon: '🚨', color: '#FF4D5E' },
  'community-block': { border: 'rgba(31,214,255,0.4)', bg: 'rgba(31,214,255,0.06)', icon: '🛡', color: '#1FD6FF' },
  'danger-report': { border: 'rgba(255,200,87,0.4)', bg: 'rgba(255,200,87,0.06)', icon: '🚩', color: '#FFC857' },
  info: { border: 'rgba(0,255,157,0.4)', bg: 'rgba(0,255,157,0.06)', icon: 'ℹ️', color: '#00FF9D' },
};

function playBeep(type: ToastType) {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    const freqMap: Record<ToastType, number> = {
      threat: 880,
      'community-block': 440,
      'danger-report': 660,
      info: 330,
    };
    osc.frequency.setValueAtTime(freqMap[type], ctx.currentTime);
    osc.type = 'sine';
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.4);
  } catch {
    // Audio not available
  }
}

function ToastItem({ toast, onRemove }: { toast: ActiveToast; onRemove: (id: string) => void }) {
  const [visible, setVisible] = React.useState(false);
  const [progress, setProgress] = React.useState(100);
  const style = TOAST_COLORS[toast.type];

  React.useEffect(() => {
    // Slide in
    const t = setTimeout(() => setVisible(true), 10);
    // Progress bar countdown
    const start = Date.now();
    const duration = 5000;
    const raf = setInterval(() => {
      const elapsed = Date.now() - start;
      const remaining = Math.max(0, 100 - (elapsed / duration) * 100);
      setProgress(remaining);
      if (remaining <= 0) {
        clearInterval(raf);
        setVisible(false);
        setTimeout(() => onRemove(toast.id), 350);
      }
    }, 50);
    return () => {
      clearTimeout(t);
      clearInterval(raf);
    };
  }, [toast.id, onRemove]);

  return (
    <div
      className="relative rounded-xl overflow-hidden transition-all duration-300 cursor-pointer select-none"
      style={{
        background: 'rgba(10, 22, 40, 0.95)',
        border: `1px solid ${style.border}`,
        boxShadow: `0 0 20px ${style.color}15, 0 8px 32px rgba(0,0,0,0.6)`,
        backdropFilter: 'blur(16px)',
        transform: visible ? 'translateX(0)' : 'translateX(110%)',
        opacity: visible ? 1 : 0,
        maxWidth: '360px',
        width: '100%',
      }}
      onClick={() => {
        setVisible(false);
        setTimeout(() => onRemove(toast.id), 350);
      }}
    >
      <div className="flex items-start gap-3 px-4 py-3">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-base mt-0.5"
          style={{ background: style.bg, border: `1px solid ${style.border}` }}
        >
          {style.icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold truncate" style={{ color: style.color }}>{toast.title}</p>
          <p className="text-xs mt-0.5 leading-relaxed" style={{ color: '#9BB5C9' }}>{toast.message}</p>
          {toast.number && (
            <p className="text-xs font-mono mt-1" style={{ color: '#EAF6FF' }}>{toast.number}</p>
          )}
        </div>
        <button
          className="flex-shrink-0 text-xs mt-0.5"
          style={{ color: '#6E8399' }}
          onClick={(e) => { e.stopPropagation(); setVisible(false); setTimeout(() => onRemove(toast.id), 350); }}
        >
          ✕
        </button>
      </div>
      {/* Progress bar */}
      <div className="h-0.5 w-full" style={{ background: 'rgba(255,255,255,0.05)' }}>
        <div
          className="h-full transition-none"
          style={{ width: `${progress}%`, background: style.color, boxShadow: `0 0 6px ${style.color}` }}
        />
      </div>
    </div>
  );
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ActiveToast[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const soundRef = useRef(soundEnabled);
  soundRef.current = soundEnabled;

  const addToast = useCallback((toast: ToastData) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    setToasts((prev) => [...prev.slice(-4), { ...toast, id, progress: 100 }]);
    if (soundRef.current) {
      playBeep(toast.type);
    }
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toggleSound = useCallback(() => setSoundEnabled((s) => !s), []);

  return (
    <ToastContext.Provider value={{ addToast, soundEnabled, toggleSound }}>
      {children}
      {/* Toast container */}
      <div
        className="fixed bottom-24 right-4 lg:bottom-6 lg:right-6 z-[9999] flex flex-col gap-2 items-end pointer-events-none"
        style={{ maxWidth: '360px', width: 'calc(100vw - 2rem)' }}
      >
        {toasts.map((toast) => (
          <div key={toast.id} className="pointer-events-auto w-full">
            <ToastItem toast={toast} onRemove={removeToast} />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function SoundToggleButton() {
  const { soundEnabled, toggleSound } = useToast();
  return (
    <button
      onClick={toggleSound}
      className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-200"
      style={{
        background: soundEnabled ? 'rgba(31,214,255,0.1)' : 'rgba(255,255,255,0.04)',
        border: `1px solid ${soundEnabled ? 'rgba(31,214,255,0.3)' : 'rgba(255,255,255,0.08)'}`,
        color: soundEnabled ? '#1FD6FF' : '#6E8399',
      }}
      title={soundEnabled ? 'Ovozni o\'chirish' : 'Ovozni yoqish'}
    >
      <span>{soundEnabled ? '🔊' : '🔇'}</span>
      <span className="hidden sm:inline">{soundEnabled ? 'Ovoz Yoqiq' : 'Ovoz O\'chiq'}</span>
    </button>
  );
}