'use client';
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { LiveEvent } from '@/services/liveSocket';

interface LiveAlertPanelProps {
  event: LiveEvent | null;
  onBlock?: (phone: string) => void;
  onIgnore?: () => void;
  onReview?: (event: LiveEvent) => void;
}

export default function LiveAlertPanel({ event, onBlock, onIgnore, onReview }: LiveAlertPanelProps) {
  return (
    <AnimatePresence>
      {event && (event.level === 'danger' || event.level === 'critical') && (
        <motion.div
          key={event.id}
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="relative rounded-2xl overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(255,77,94,0.12) 0%, rgba(255,23,68,0.06) 100%)',
            border: '1px solid rgba(255,77,94,0.4)',
            boxShadow: '0 0 32px rgba(255,77,94,0.2), 0 4px 16px rgba(0,0,0,0.4)',
          }}
        >
          {/* Animated danger border */}
          <motion.div
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{ border: '1px solid rgba(255,77,94,0.6)' }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />

          {/* Scanner line */}
          <motion.div
            className="absolute left-0 right-0 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(255,77,94,0.6), transparent)' }}
            animate={{ top: ['0%', '100%'] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
          />

          <div className="relative z-10 p-5">
            {/* Header */}
            <div className="flex items-start gap-3 mb-4">
              <motion.div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(255,77,94,0.15)', border: '1px solid rgba(255,77,94,0.3)' }}
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF4D5E" strokeWidth="2" strokeLinecap="round">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              </motion.div>

              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-bold text-red-400">{event.title}</span>
                  <motion.span
                    className="text-xs px-2 py-0.5 rounded-full font-bold"
                    style={{ background: 'rgba(255,77,94,0.2)', color: '#FF4D5E', border: '1px solid rgba(255,77,94,0.4)' }}
                    animate={{ opacity: [1, 0.6, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                  >
                    XAVFLI
                  </motion.span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,200,200,0.85)' }}>
                  {event.message}
                </p>
              </div>
            </div>

            {/* Metadata */}
            <div className="flex flex-wrap gap-3 mb-4 p-3 rounded-xl"
              style={{ background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(255,77,94,0.15)' }}>
              {event.phone && (
                <div>
                  <div className="text-xs mb-0.5" style={{ color: 'rgba(155,181,201,0.5)' }}>Raqam</div>
                  <div className="text-sm font-mono font-semibold text-red-300">{event.phone}</div>
                </div>
              )}
              {event.duration !== undefined && (
                <div>
                  <div className="text-xs mb-0.5" style={{ color: 'rgba(155,181,201,0.5)' }}>Davomiyligi</div>
                  <div className="text-sm font-semibold text-red-300">{event.duration}s</div>
                </div>
              )}
              {event.score !== undefined && event.score > 0 && (
                <div>
                  <div className="text-xs mb-0.5" style={{ color: 'rgba(155,181,201,0.5)' }}>Risk balli</div>
                  <div className="text-sm font-semibold text-red-300">{event.score}%</div>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex gap-2">
              <motion.button
                onClick={() => event.phone && onBlock?.(event.phone)}
                className="flex-1 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all"
                style={{
                  background: 'rgba(255,77,94,0.2)',
                  border: '1px solid rgba(255,77,94,0.4)',
                  color: '#FF4D5E',
                }}
                whileHover={{ background: 'rgba(255,77,94,0.3)' }}
                whileTap={{ scale: 0.97 }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                </svg>
                Bloklash
              </motion.button>

              <motion.button
                onClick={() => event && onReview?.(event)}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all"
                style={{
                  background: 'rgba(31,214,255,0.08)',
                  border: '1px solid rgba(31,214,255,0.2)',
                  color: '#1FD6FF',
                }}
                whileHover={{ background: 'rgba(31,214,255,0.14)' }}
                whileTap={{ scale: 0.97 }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                Ko&apos;rib chiqish
              </motion.button>

              <motion.button
                onClick={onIgnore}
                className="px-4 py-2.5 rounded-xl text-sm font-medium transition-all"
                style={{
                  background: 'rgba(155,181,201,0.06)',
                  border: '1px solid rgba(155,181,201,0.12)',
                  color: 'rgba(155,181,201,0.6)',
                }}
                whileHover={{ background: 'rgba(155,181,201,0.1)' }}
                whileTap={{ scale: 0.97 }}
              >
                E&apos;tiborsiz
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
