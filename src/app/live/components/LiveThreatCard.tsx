'use client';
import React from 'react';
import { motion } from 'framer-motion';
import type { LiveEvent } from '@/services/liveSocket';

interface LiveThreatCardProps {
  event: LiveEvent;
  index?: number;
}

const LEVEL_CONFIG = {
  safe: { color: '#00FF9D', bg: 'rgba(0,255,157,0.06)', border: 'rgba(0,255,157,0.18)', label: 'Xavfsiz' },
  suspicious: { color: '#FFB800', bg: 'rgba(255,184,0,0.06)', border: 'rgba(255,184,0,0.2)', label: 'Shubhali' },
  danger: { color: '#FF4D5E', bg: 'rgba(255,77,94,0.08)', border: 'rgba(255,77,94,0.25)', label: 'Xavfli' },
  critical: { color: '#FF1744', bg: 'rgba(255,23,68,0.1)', border: 'rgba(255,23,68,0.35)', label: 'Kritik' },
};

const TYPE_ICONS: Record<string, React.ReactNode> = {
  'call.started': (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  'call.escalated': (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  ),
  'threat.alert': (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  ),
  'blocklist.updated': (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
    </svg>
  ),
  'security.score.updated': (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
};

function formatTime(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  } catch {
    return '';
  }
}

export default function LiveThreatCard({ event, index = 0 }: LiveThreatCardProps) {
  const cfg = LEVEL_CONFIG[event.level] || LEVEL_CONFIG.suspicious;
  const icon = TYPE_ICONS[event.type] || TYPE_ICONS['threat.alert'];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20, scale: 0.97 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: 'easeOut' }}
      className="relative rounded-xl p-3.5 overflow-hidden"
      style={{
        background: cfg.bg,
        border: `1px solid ${cfg.border}`,
        boxShadow: event.level === 'danger' || event.level === 'critical'
          ? `0 0 16px ${cfg.bg}, 0 2px 8px rgba(0,0,0,0.3)`
          : '0 2px 8px rgba(0,0,0,0.2)',
      }}
    >
      {/* Danger pulse overlay */}
      {(event.level === 'danger' || event.level === 'critical') && (
        <motion.div
          className="absolute inset-0 rounded-xl pointer-events-none"
          style={{ background: `linear-gradient(135deg, ${cfg.bg} 0%, transparent 60%)` }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}

      <div className="relative z-10 flex items-start gap-3">
        {/* Icon */}
        <div
          className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5"
          style={{ background: `${cfg.color}18`, color: cfg.color, border: `1px solid ${cfg.color}30` }}
        >
          {icon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-sm font-semibold text-white truncate">{event.title}</span>
            <span
              className="flex-shrink-0 text-xs px-1.5 py-0.5 rounded-md font-medium"
              style={{ background: `${cfg.color}15`, color: cfg.color, border: `1px solid ${cfg.color}25` }}
            >
              {cfg.label}
            </span>
          </div>

          <p className="text-xs leading-relaxed" style={{ color: 'rgba(155,181,201,0.8)' }}>
            {event.message}
          </p>

          <div className="flex items-center gap-3 mt-2">
            {event.phone && (
              <span className="text-xs font-mono" style={{ color: cfg.color }}>
                {event.phone}
              </span>
            )}
            {event.score !== undefined && event.score > 0 && (
              <span className="text-xs" style={{ color: 'rgba(155,181,201,0.6)' }}>
                Risk: <span style={{ color: cfg.color }}>{event.score}%</span>
              </span>
            )}
            <span className="text-xs ml-auto" style={{ color: 'rgba(155,181,201,0.45)' }}>
              {formatTime(event.timestamp)}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
