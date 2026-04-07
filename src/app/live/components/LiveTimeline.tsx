'use client';
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { LiveEvent } from '@/services/liveSocket';

interface LiveTimelineProps {
  events: LiveEvent[];
}

const LEVEL_DOT: Record<string, string> = {
  safe: '#00FF9D',
  suspicious: '#FFB800',
  danger: '#FF4D5E',
  critical: '#FF1744',
};

function formatTime(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  } catch {
    return '';
  }
}

export default function LiveTimeline({ events }: LiveTimelineProps) {
  if (events.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 gap-3">
        <div className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(31,214,255,0.08)', border: '1px solid rgba(31,214,255,0.15)' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        </div>
        <p className="text-sm" style={{ color: 'rgba(155,181,201,0.5)' }}>
          Hodisalar kutilmoqda...
        </p>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Vertical line */}
      <div
        className="absolute left-4 top-0 bottom-0 w-px"
        style={{ background: 'linear-gradient(180deg, rgba(31,214,255,0.3) 0%, rgba(31,214,255,0.05) 100%)' }}
      />

      <div className="space-y-0">
        <AnimatePresence initial={false}>
          {events.map((event, i) => {
            const dotColor = LEVEL_DOT[event.level] || '#1FD6FF';
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.3, delay: i === 0 ? 0 : 0 }}
                className="relative flex gap-4 pb-4 pl-8"
              >
                {/* Dot */}
                <div
                  className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full flex-shrink-0 -translate-x-1/2"
                  style={{
                    background: dotColor,
                    boxShadow: `0 0 6px ${dotColor}`,
                    border: `2px solid rgba(3,7,18,0.8)`,
                  }}
                />

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold" style={{ color: dotColor }}>
                      {event.title}
                    </span>
                    <span className="text-xs flex-shrink-0" style={{ color: 'rgba(155,181,201,0.4)' }}>
                      {formatTime(event.timestamp)}
                    </span>
                  </div>
                  <p className="text-xs mt-0.5 leading-relaxed" style={{ color: 'rgba(155,181,201,0.65)' }}>
                    {event.message}
                  </p>
                  {event.phone && (
                    <span className="text-xs font-mono mt-0.5 block" style={{ color: 'rgba(31,214,255,0.7)' }}>
                      {event.phone}
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
