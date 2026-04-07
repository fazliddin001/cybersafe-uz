'use client';
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { LiveEvent } from '@/services/liveSocket';
import LiveThreatCard from './LiveThreatCard';

interface LiveFeedProps {
  events: LiveEvent[];
  maxVisible?: number;
}

export default function LiveFeed({ events, maxVisible = 20 }: LiveFeedProps) {
  const visible = events.slice(0, maxVisible);

  return (
    <div className="space-y-2.5">
      {visible.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 gap-3">
          <motion.div
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(31,214,255,0.06)', border: '1px solid rgba(31,214,255,0.12)' }}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="1.5" strokeLinecap="round" opacity="0.6">
              <path d="M5 12.55a11 11 0 0 1 14.08 0" />
              <path d="M1.42 9a16 16 0 0 1 21.16 0" />
              <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
              <circle cx="12" cy="20" r="1" fill="#1FD6FF" />
            </svg>
          </motion.div>
          <div className="text-center">
            <p className="text-sm font-medium" style={{ color: 'rgba(155,181,201,0.6)' }}>
              Real-time hodisalar kutilmoqda
            </p>
            <p className="text-xs mt-1" style={{ color: 'rgba(155,181,201,0.35)' }}>
              WebSocket orqali yangi hodisalar bu yerda ko&apos;rinadi
            </p>
          </div>
        </div>
      ) : (
        <AnimatePresence initial={false}>
          {visible.map((event, i) => (
            <LiveThreatCard key={event.id} event={event} index={i} />
          ))}
        </AnimatePresence>
      )}
    </div>
  );
}
