'use client';
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LiveTimerProps {
  duration: number;
  isEscalated: boolean;
  phone?: string;
}

export default function LiveTimer({ duration, isEscalated, phone }: LiveTimerProps) {
  const [displayDuration, setDisplayDuration] = useState(duration);

  useEffect(() => {
    setDisplayDuration(duration);
  }, [duration]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const ringColor = isEscalated ? '#FF4D5E' : duration >= 2 ? '#FFB800' : '#1FD6FF';
  const ringGlow = isEscalated ? 'rgba(255,77,94,0.4)' : duration >= 2 ? 'rgba(255,184,0,0.3)' : 'rgba(31,214,255,0.3)';
  const circumference = 2 * Math.PI * 44;
  const progress = Math.min(displayDuration / 10, 1);

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Ring timer */}
      <div className="relative w-28 h-28 flex items-center justify-center">
        {/* Glow */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{ background: `radial-gradient(circle, ${ringGlow} 0%, transparent 70%)` }}
          animate={{ opacity: isEscalated ? [0.5, 1, 0.5] : [0.3, 0.6, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />

        {/* SVG ring */}
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
          {/* Track */}
          <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
          {/* Progress */}
          <motion.circle
            cx="50" cy="50" r="44"
            fill="none"
            stroke={ringColor}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - progress)}
            style={{ filter: `drop-shadow(0 0 4px ${ringColor})` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </svg>

        {/* Time display */}
        <div className="relative z-10 text-center">
          <motion.div
            className="text-2xl font-mono font-bold"
            style={{ color: ringColor, textShadow: `0 0 12px ${ringColor}` }}
            key={displayDuration}
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            {formatTime(displayDuration)}
          </motion.div>
          <div className="text-xs mt-0.5" style={{ color: 'rgba(155,181,201,0.6)' }}>
            soniya
          </div>
        </div>
      </div>

      {/* Status label */}
      <AnimatePresence mode="wait">
        {isEscalated ? (
          <motion.div
            key="escalated"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full"
            style={{
              background: 'rgba(255,77,94,0.12)',
              border: '1px solid rgba(255,77,94,0.35)',
              boxShadow: '0 0 12px rgba(255,77,94,0.2)',
            }}
          >
            <motion.div
              className="w-2 h-2 rounded-full bg-red-500"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 0.6, repeat: Infinity }}
            />
            <span className="text-xs font-semibold text-red-400">XAVF ESKALATSIYASI</span>
          </motion.div>
        ) : (
          <motion.div
            key="active"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full"
            style={{
              background: 'rgba(31,214,255,0.08)',
              border: '1px solid rgba(31,214,255,0.2)',
            }}
          >
            <motion.div
              className="w-2 h-2 rounded-full"
              style={{ background: '#1FD6FF' }}
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <span className="text-xs font-medium" style={{ color: '#1FD6FF' }}>
              {phone ? `${phone} — tahlil qilinmoqda` : "Qo'ng'iroq davom etmoqda"}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
