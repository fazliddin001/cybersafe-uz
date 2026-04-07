'use client';
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { LiveConnectionState } from '@/services/liveSocket';

interface LiveConnectionStatusProps {
  state: LiveConnectionState;
  onReconnect?: () => void;
}

const STATE_CONFIG: Record<LiveConnectionState, {
  label: string;
  color: string;
  bg: string;
  border: string;
  pulse: boolean;
  description: string;
}> = {
  connecting: {
    label: 'Ulanmoqda...',
    color: '#FFB800',
    bg: 'rgba(255,184,0,0.08)',
    border: 'rgba(255,184,0,0.25)',
    pulse: true,
    description: 'Django Channels WebSocket serveriga ulanish...',
  },
  connected: {
    label: 'Ulangan',
    color: '#00FF9D',
    bg: 'rgba(0,255,157,0.08)',
    border: 'rgba(0,255,157,0.25)',
    pulse: true,
    description: 'Real-time WebSocket orqali ulangan',
  },
  demo: {
    label: 'Demo rejim',
    color: '#1FD6FF',
    bg: 'rgba(31,214,255,0.08)',
    border: 'rgba(31,214,255,0.25)',
    pulse: true,
    description: 'Demo rejimida ishlayapsiz — real backend ulanganda WebSocket ishlatiladi',
  },
  disconnected: {
    label: "Ulanmagan",
    color: '#9BB5C9',
    bg: 'rgba(155,181,201,0.06)',
    border: 'rgba(155,181,201,0.15)',
    pulse: false,
    description: "WebSocket ulanishi yo'q",
  },
  error: {
    label: 'Xatolik',
    color: '#FF4D5E',
    bg: 'rgba(255,77,94,0.08)',
    border: 'rgba(255,77,94,0.25)',
    pulse: false,
    description: 'Ulanishda xatolik yuz berdi',
  },
};

export default function LiveConnectionStatus({ state, onReconnect }: LiveConnectionStatusProps) {
  const cfg = STATE_CONFIG[state];

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between px-4 py-2.5 rounded-xl"
      style={{
        background: cfg.bg,
        border: `1px solid ${cfg.border}`,
        boxShadow: `0 0 12px ${cfg.bg}`,
      }}
    >
      <div className="flex items-center gap-3">
        {/* Animated dot */}
        <div className="relative flex items-center justify-center w-5 h-5">
          {cfg.pulse && (
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ background: cfg.color, opacity: 0.25 }}
              animate={{ scale: [1, 1.8, 1], opacity: [0.25, 0, 0.25] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
          <div
            className="w-2.5 h-2.5 rounded-full"
            style={{ background: cfg.color, boxShadow: `0 0 6px ${cfg.color}` }}
          />
        </div>

        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold" style={{ color: cfg.color }}>
              {cfg.label}
            </span>
            {state === 'demo' && (
              <span className="text-xs px-1.5 py-0.5 rounded-md font-medium"
                style={{ background: 'rgba(31,214,255,0.12)', color: '#1FD6FF', border: '1px solid rgba(31,214,255,0.2)' }}>
                DEMO
              </span>
            )}
          </div>
          <p className="text-xs mt-0.5" style={{ color: 'rgba(155,181,201,0.7)' }}>
            {cfg.description}
          </p>
        </div>
      </div>

      {/* WebSocket icon */}
      <div className="flex items-center gap-2">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={cfg.color} strokeWidth="1.8" strokeLinecap="round" opacity="0.7">
          <path d="M5 12.55a11 11 0 0 1 14.08 0" />
          <path d="M1.42 9a16 16 0 0 1 21.16 0" />
          <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
          <circle cx="12" cy="20" r="1" fill={cfg.color} />
        </svg>

        <AnimatePresence>
          {(state === 'disconnected' || state === 'error') && onReconnect && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={onReconnect}
              className="text-xs px-2.5 py-1 rounded-lg font-medium transition-all"
              style={{
                background: 'rgba(31,214,255,0.1)',
                color: '#1FD6FF',
                border: '1px solid rgba(31,214,255,0.25)',
              }}
              whileTap={{ scale: 0.95 }}
            >
              Qayta ulash
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
