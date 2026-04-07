'use client';
import React, { useState, useEffect, useRef } from 'react';

type DemoState = 'idle' | 'ringing' | 'blocked' | 'ignored';

export default function CallProtectionDemo() {
  const [state, setState] = useState<DemoState>('idle');
  const [blockedCount, setBlockedCount] = useState(124);
  const [pulseActive, setPulseActive] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Start ringing after mount
  useEffect(() => {
    const t = setTimeout(() => {
      setState('ringing');
      setPulseActive(true);
    }, 800);
    return () => clearTimeout(t);
  }, []);

  // Pulse interval while ringing
  useEffect(() => {
    if (state === 'ringing') {
      intervalRef.current = setInterval(() => {
        setPulseActive(p => !p);
      }, 600);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setPulseActive(false);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [state]);

  const handleBlock = () => {
    setState('blocked');
    setBlockedCount(c => c + 1);
  };

  const handleIgnore = () => {
    setState('ignored');
  };

  const handleReset = () => {
    setState('idle');
    setTimeout(() => {
      setState('ringing');
      setPulseActive(true);
    }, 600);
  };

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: 'rgba(6, 14, 28, 0.95)',
        border: '1px solid rgba(31, 214, 255, 0.15)',
        boxShadow: '0 0 40px rgba(0,0,0,0.6), 0 0 80px rgba(31,214,255,0.04)',
      }}
    >
      {/* Header bar */}
      <div
        className="flex items-center justify-between px-5 py-3"
        style={{
          background: 'rgba(10, 22, 40, 0.8)',
          borderBottom: '1px solid rgba(31, 214, 255, 0.08)',
        }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: '#00FF9D', boxShadow: '0 0 6px #00FF9D' }}
          />
          <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#1FD6FF' }}>
            AI Threat Detection: Active
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#00FF9D" strokeWidth="2.5">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <span className="text-xs" style={{ color: '#6E8399' }}>CyberSafe Demo</span>
        </div>
      </div>

      {/* Phone mock */}
      <div className="flex flex-col items-center py-8 px-4 gap-6">
        {/* Phone frame */}
        <div
          className="relative w-56 rounded-3xl overflow-hidden"
          style={{
            background: 'linear-gradient(180deg, #0a1628 0%, #060e1c 100%)',
            border: '2px solid rgba(31, 214, 255, 0.2)',
            boxShadow: '0 0 30px rgba(31,214,255,0.08), inset 0 1px 0 rgba(255,255,255,0.05)',
            minHeight: 340,
          }}
        >
          {/* Notch */}
          <div className="flex justify-center pt-3 pb-1">
            <div className="w-20 h-5 rounded-full" style={{ background: '#030810' }} />
          </div>

          {/* Screen content */}
          <div className="px-4 pb-6 flex flex-col items-center gap-4">
            {/* Status */}
            <p className="text-xs tracking-widest uppercase" style={{ color: '#6E8399' }}>
              {state === 'ringing' ? 'Kiruvchi qo\'ng\'iroq' : state === 'blocked' ? 'Bloklandi' : state === 'ignored' ? 'Rad etildi' : 'Kutilmoqda...'}
            </p>

            {/* Avatar / icon with pulse rings */}
            <div className="relative flex items-center justify-center" style={{ width: 88, height: 88 }}>
              {/* Pulse rings — only when ringing */}
              {state === 'ringing' && (
                <>
                  <div
                    className="absolute rounded-full animate-ping"
                    style={{
                      width: 88, height: 88,
                      background: 'rgba(255,60,60,0.12)',
                      border: '1px solid rgba(255,60,60,0.3)',
                      animationDuration: '1s',
                    }}
                  />
                  <div
                    className="absolute rounded-full animate-ping"
                    style={{
                      width: 72, height: 72,
                      background: 'rgba(255,60,60,0.15)',
                      border: '1px solid rgba(255,60,60,0.4)',
                      animationDuration: '1s',
                      animationDelay: '0.2s',
                    }}
                  />
                </>
              )}

              {/* Avatar circle */}
              <div
                className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500"
                style={{
                  background: state === 'blocked' ?'rgba(0,255,157,0.12)'
                    : state === 'ignored' ?'rgba(110,131,153,0.15)' :'rgba(255,60,60,0.12)',
                  border: `2px solid ${state === 'blocked' ? '#00FF9D' : state === 'ignored' ? '#6E8399' : '#FF3C3C'}`,
                  boxShadow: state === 'blocked' ?'0 0 20px rgba(0,255,157,0.3)'
                    : state === 'ignored' ?'none' :'0 0 20px rgba(255,60,60,0.35)',
                }}
              >
                {state === 'blocked' ? (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00FF9D" strokeWidth="2.5">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                ) : state === 'ignored' ? (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6E8399" strokeWidth="2.5">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                ) : (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FF3C3C" strokeWidth="2.5">
                    <path d="M20 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
                    <path d="M12 12h.01" />
                    <path d="M8 12h.01" />
                    <path d="M16 12h.01" />
                  </svg>
                )}
              </div>
            </div>

            {/* Phone number */}
            <div className="text-center">
              <p className="text-lg font-bold tracking-wider" style={{ color: '#EAF6FF' }}>+998 90 123 45 67</p>
              <p className="text-xs mt-0.5" style={{ color: '#6E8399' }}>Noma'lum raqam</p>
            </div>

            {/* Danger alert */}
            {state === 'ringing' && (
              <div
                className="w-full rounded-xl px-3 py-3 text-center transition-all duration-300"
                style={{
                  background: 'rgba(255,60,60,0.1)',
                  border: '1px solid rgba(255,60,60,0.35)',
                  boxShadow: pulseActive ? '0 0 16px rgba(255,60,60,0.25)' : '0 0 4px rgba(255,60,60,0.1)',
                  transition: 'box-shadow 0.3s ease',
                }}
              >
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#FF3C3C" strokeWidth="2.5">
                    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                    <path d="M12 9v4" />
                    <path d="M12 17h.01" />
                  </svg>
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#FF3C3C' }}>Xavfli raqam aniqlandi</span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: '#FFB3B3' }}>
                  Dangerous number detected. This call may be a scam.
                </p>
              </div>
            )}

            {/* Success message */}
            {state === 'blocked' && (
              <div
                className="w-full rounded-xl px-3 py-3 text-center"
                style={{
                  background: 'rgba(0,255,157,0.08)',
                  border: '1px solid rgba(0,255,157,0.3)',
                  boxShadow: '0 0 16px rgba(0,255,157,0.15)',
                }}
              >
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#00FF9D" strokeWidth="2.5">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#00FF9D' }}>Muvaffaqiyatli bloklandi</span>
                </div>
                <p className="text-xs" style={{ color: '#80FFD0' }}>Number blocked successfully</p>
              </div>
            )}

            {/* Ignored message */}
            {state === 'ignored' && (
              <div
                className="w-full rounded-xl px-3 py-3 text-center"
                style={{
                  background: 'rgba(110,131,153,0.08)',
                  border: '1px solid rgba(110,131,153,0.2)',
                }}
              >
                <p className="text-xs" style={{ color: '#9BB5C9' }}>Qo'ng'iroq rad etildi</p>
              </div>
            )}

            {/* Action buttons */}
            {state === 'ringing' && (
              <div className="flex gap-3 w-full mt-1">
                <button
                  onClick={handleBlock}
                  className="flex-1 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 active:scale-95"
                  style={{
                    background: 'rgba(255,60,60,0.15)',
                    border: '1px solid rgba(255,60,60,0.4)',
                    color: '#FF3C3C',
                    boxShadow: '0 0 12px rgba(255,60,60,0.15)',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,60,60,0.25)';
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 20px rgba(255,60,60,0.3)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,60,60,0.15)';
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 12px rgba(255,60,60,0.15)';
                  }}
                >
                  🚫 Block Number
                </button>
                <button
                  onClick={handleIgnore}
                  className="flex-1 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 active:scale-95"
                  style={{
                    background: 'rgba(110,131,153,0.1)',
                    border: '1px solid rgba(110,131,153,0.25)',
                    color: '#9BB5C9',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLButtonElement).style.background = 'rgba(110,131,153,0.2)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLButtonElement).style.background = 'rgba(110,131,153,0.1)';
                  }}
                >
                  Ignore
                </button>
              </div>
            )}

            {/* Reset button */}
            {(state === 'blocked' || state === 'ignored') && (
              <button
                onClick={handleReset}
                className="w-full py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 active:scale-95"
                style={{
                  background: 'rgba(31,214,255,0.08)',
                  border: '1px solid rgba(31,214,255,0.2)',
                  color: '#1FD6FF',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLButtonElement).style.background = 'rgba(31,214,255,0.15)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.background = 'rgba(31,214,255,0.08)';
                }}
              >
                ↺ Demo qayta boshlash
              </button>
            )}
          </div>
        </div>

        {/* Stats row */}
        <div className="flex items-center gap-4 flex-wrap justify-center">
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-xl"
            style={{
              background: 'rgba(10, 22, 40, 0.7)',
              border: '1px solid rgba(31,214,255,0.1)',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FF3C3C" strokeWidth="2.5">
              <circle cx="12" cy="12" r="10" />
              <path d="m4.9 4.9 14.2 14.2" />
            </svg>
            <span className="text-xs" style={{ color: '#9BB5C9' }}>Bloklangan tahdidlar:</span>
            <span
              className="text-sm font-bold tabular-nums transition-all duration-300"
              style={{ color: '#00FF9D', textShadow: '0 0 8px rgba(0,255,157,0.4)' }}
            >
              {blockedCount}
            </span>
          </div>

          <div
            className="flex items-center gap-2 px-4 py-2 rounded-xl"
            style={{
              background: 'rgba(10, 22, 40, 0.7)',
              border: '1px solid rgba(31,214,255,0.1)',
            }}
          >
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#00FF9D' }} />
            <span className="text-xs" style={{ color: '#9BB5C9' }}>AI himoya:</span>
            <span className="text-xs font-semibold" style={{ color: '#00FF9D' }}>Faol</span>
          </div>

          <div
            className="flex items-center gap-2 px-4 py-2 rounded-xl"
            style={{
              background: 'rgba(10, 22, 40, 0.7)',
              border: '1px solid rgba(31,214,255,0.1)',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="2.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <span className="text-xs" style={{ color: '#9BB5C9' }}>Himoya darajasi:</span>
            <span className="text-xs font-semibold" style={{ color: '#1FD6FF' }}>Yuqori</span>
          </div>
        </div>
      </div>
    </div>
  );
}
