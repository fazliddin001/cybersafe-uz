'use client';
import React, { useEffect, useState, useCallback } from 'react';

interface CallTimerProps {
  isActive: boolean;
  onEscalate?: () => void;
  escalateAfter?: number; // seconds
}

export default function CallTimer({ isActive, onEscalate, escalateAfter = 2 }: CallTimerProps) {
  const [seconds, setSeconds] = useState(0);
  const [escalated, setEscalated] = useState(false);

  const reset = useCallback(() => {
    setSeconds(0);
    setEscalated(false);
  }, []);

  useEffect(() => {
    if (!isActive) {
      reset();
      return;
    }
    const interval = setInterval(() => {
      setSeconds((prev) => {
        const next = prev + 1;
        if (next >= escalateAfter && !escalated) {
          setEscalated(true);
          onEscalate?.();
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isActive, escalateAfter, escalated, onEscalate, reset]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const danger = escalated || seconds >= escalateAfter;
  const color = danger ? '#FF4D5E' : seconds > 0 ? '#FFC857' : '#00FF9D';

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Timer Ring */}
      <div className="relative w-24 h-24">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 96 96">
          <circle cx="48" cy="48" r="40" fill="none" stroke="rgba(31,214,255,0.1)" strokeWidth="6" />
          <circle
            cx="48" cy="48" r="40"
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 40}`}
            strokeDashoffset={`${2 * Math.PI * 40 * (1 - Math.min(seconds / 60, 1))}`}
            style={{ transition: 'stroke-dashoffset 1s linear, stroke 0.3s ease', filter: `drop-shadow(0 0 6px ${color}80)` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-bold font-mono" style={{ color }}>
            {formatTime(seconds)}
          </span>
          {isActive && (
            <span className="text-xs" style={{ color: '#6E8399' }}>davom etmoqda</span>
          )}
        </div>
      </div>

      {/* Status */}
      {isActive && (
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: `rgba(${danger ? '255,77,94' : '255,200,87'}, 0.1)`, border: `1px solid rgba(${danger ? '255,77,94' : '255,200,87'}, 0.3)` }}>
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: color }} />
          <span className="text-xs font-semibold" style={{ color }}>
            {danger ? '⚠️ YUQORI XAVF — Demo eskalatsiya' : 'Qo\'ng\'iroq davom etmoqda'}
          </span>
        </div>
      )}

      {/* Demo note */}
      {danger && (
        <div className="text-center px-4 py-2 rounded-lg" style={{ background: 'rgba(255,77,94,0.06)', border: '1px solid rgba(255,77,94,0.15)' }}>
          <p className="text-xs" style={{ color: '#9BB5C9' }}>
            <span style={{ color: '#FF4D5E', fontWeight: 600 }}>Demo rejim:</span> Haqiqiy ilovada bu signal qurilma darajasida ishlaydi
          </p>
        </div>
      )}
    </div>
  );
}
