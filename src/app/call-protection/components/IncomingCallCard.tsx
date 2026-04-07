'use client';
import React, { useState } from 'react';
import RiskGauge from './RiskGauge';
import AIAnalysisPanel from './AIAnalysisPanel';
import { toast } from 'sonner';

export default function IncomingCallCard() {
  const [isBlocked, setIsBlocked] = useState(false);
  const [isAllowed, setIsAllowed] = useState(false);

  const callerNumber = '+998 90 123 45 67';
  const riskScore = 87;
  const scamType = 'Soxta bank xodimi';

  const handleBlock = () => {
    setIsBlocked(true);
    toast?.success('Raqam bloklandi', { description: `${callerNumber} raqami muvaffaqiyatli bloklandi` });
  };

  const handleAllow = () => {
    setIsAllowed(true);
    toast?.success('Raqamga ruxsat berildi', { description: `${callerNumber} raqamiga ruxsat berildi` });
  };

  const handleReport = () => {
    toast?.success('Hisobot yuborildi', { description: "Sizning hisobotingiz ko'rib chiqiladi" });
  };

  return (
    <div
      className="rounded-2xl p-8 scanner-line overflow-hidden relative"
      style={{
        background: 'rgba(10, 22, 40, 0.8)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255, 77, 94, 0.3)',
        boxShadow: '0 0 40px rgba(255, 77, 94, 0.1), 0 8px 32px rgba(0, 0, 0, 0.5)',
        animation: isBlocked || isAllowed ? 'none' : 'pulse-threat 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }}
    >
      {/* Ambient danger glow */}
      <div className="absolute top-0 left-0 right-0 h-32 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(255, 77, 94, 0.12) 0%, transparent 70%)' }} />

      {/* Status Banner */}
      {(isBlocked || isAllowed) && (
        <div
          className="absolute top-0 left-0 right-0 py-2 text-center text-sm font-semibold"
          style={{
            background: isBlocked ? 'rgba(255, 77, 94, 0.15)' : 'rgba(0, 255, 157, 0.15)',
            borderBottom: `1px solid ${isBlocked ? 'rgba(255, 77, 94, 0.3)' : 'rgba(0, 255, 157, 0.3)'}`,
            color: isBlocked ? '#FF4D5E' : '#00FF9D',
          }}
        >
          {isBlocked ? '🚫 Raqam bloklandi' : '✓ Raqamga ruxsat berildi'}
        </div>
      )}

      <div className={`grid grid-cols-1 lg:grid-cols-3 gap-8 ${isBlocked || isAllowed ? 'mt-10' : ''}`}>
        {/* Left: Caller Info & Risk Gauge */}
        <div className="lg:col-span-1 space-y-6">
          {/* Caller Number */}
          <div className="text-center space-y-3">
            <div className="relative inline-flex items-center justify-center">
              <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: 'rgba(255, 77, 94, 0.1)', border: '2px solid rgba(255, 77, 94, 0.4)' }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FF4D5E" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.77a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              {/* Pulse rings */}
              {!isBlocked && !isAllowed && (
                <>
                  <div className="absolute inset-0 rounded-full" style={{ border: '2px solid rgba(255, 77, 94, 0.3)', animation: 'ring-expand 2s ease-out infinite' }} />
                  <div className="absolute inset-0 rounded-full" style={{ border: '2px solid rgba(255, 77, 94, 0.2)', animation: 'ring-expand 2s ease-out infinite 1s' }} />
                </>
              )}
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#6E8399' }}>Kiruvchi Qo'ng'iroq</p>
              <p className="text-2xl font-bold font-mono" style={{ color: '#EAF6FF' }}>{callerNumber}</p>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ background: 'rgba(255, 77, 94, 0.1)', border: '1px solid rgba(255, 77, 94, 0.3)' }}>
              <span className="text-sm font-semibold" style={{ color: '#FF4D5E' }}>⚠ {scamType}</span>
            </div>
          </div>

          {/* Risk Gauge */}
          <RiskGauge score={riskScore} />

          {/* Decision Buttons */}
          <div className="space-y-2.5">
            <button
              onClick={handleBlock}
              disabled={isBlocked || isAllowed}
              className="w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 neon-glow-red"
              style={{
                background: 'linear-gradient(135deg, #FF4D5E 0%, #FF2D3E 100%)',
                color: '#fff',
                opacity: isBlocked || isAllowed ? 0.5 : 1,
                cursor: isBlocked || isAllowed ? 'not-allowed' : 'pointer',
              }}
            >
              🚫 Bloklash
            </button>
            <button
              onClick={handleAllow}
              disabled={isBlocked || isAllowed}
              className="w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 border"
              style={{
                borderColor: 'rgba(0, 255, 157, 0.3)',
                color: '#00FF9D',
                background: 'rgba(0, 255, 157, 0.06)',
                opacity: isBlocked || isAllowed ? 0.5 : 1,
                cursor: isBlocked || isAllowed ? 'not-allowed' : 'pointer',
              }}
            >
              ✓ Ruxsat Berish
            </button>
            <button
              onClick={handleReport}
              className="w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 border"
              style={{ borderColor: 'rgba(255, 200, 87, 0.3)', color: '#FFC857', background: 'rgba(255, 200, 87, 0.06)' }}
            >
              🚩 Hisobot Qilish
            </button>
          </div>
        </div>

        {/* Right: AI Analysis */}
        <div className="lg:col-span-2">
          <AIAnalysisPanel callerNumber={callerNumber} riskScore={riskScore} scamType={scamType} />
        </div>
      </div>
    </div>
  );
}