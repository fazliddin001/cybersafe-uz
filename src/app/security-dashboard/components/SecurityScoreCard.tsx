'use client';
import React from 'react';
import SecurityScoreGauge from './SecurityScoreGauge';

export default function SecurityScoreCard() {
  const score = 78;

  const getScoreStatus = (s: number) => {
    if (s >= 80) return { label: 'Yuqori xavfsizlik', color: '#00FF9D', bg: 'rgba(0, 255, 157, 0.08)', border: 'rgba(0, 255, 157, 0.25)' };
    if (s >= 50) return { label: "O'rtacha xavfsizlik", color: '#FFC857', bg: 'rgba(255, 200, 87, 0.08)', border: 'rgba(255, 200, 87, 0.25)' };
    return { label: 'Past xavfsizlik', color: '#FF4D5E', bg: 'rgba(255, 77, 94, 0.08)', border: 'rgba(255, 77, 94, 0.25)' };
  };

  const status = getScoreStatus(score);

  return (
    <div
      className="rounded-2xl p-5 sm:p-8 scanner-line overflow-hidden relative"
      style={{
        background: 'rgba(10, 22, 40, 0.7)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(31, 214, 255, 0.12)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
      }}
    >
      {/* Ambient glow */}
      <div className="absolute top-0 right-0 w-64 h-64 pointer-events-none opacity-30" style={{ background: `radial-gradient(ellipse, ${status.color}15 0%, transparent 70%)` }} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
        {/* Left: Score Info */}
        <div className="space-y-4 lg:space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#6E8399' }}>
                Xavfsizlik Balli
              </span>
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: 'rgba(0, 255, 157, 0.1)', border: '1px solid rgba(0, 255, 157, 0.3)', color: '#00FF9D' }}>
                ↑ +5 bu hafta
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl sm:text-7xl font-bold font-mono" style={{ color: status.color }}>
                {score}
              </span>
              <span className="text-xl sm:text-2xl font-mono" style={{ color: '#6E8399' }}>/100</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ background: status.bg, border: `1px solid ${status.border}` }}>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: status.color }} />
              <span className="text-sm font-semibold" style={{ color: status.color }}>{status.label}</span>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { icon: '✓', text: 'Real vaqtli himoya faol', sub: 'Barcha kiruvchi qo\'ng\'iroqlar AI tomonidan tekshirilmoqda', color: '#00FF9D' },
              { icon: '✓', text: '247,000+ foydalanuvchilar tarmog\'i', sub: 'Crowd-sourced threat intelligence faol', color: '#00FF9D' },
              { icon: '⚠', text: '3 ta faol tahdid', sub: 'Darhol e\'tibor talab qiladi', color: '#FFC857' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-sm font-bold flex-shrink-0 mt-0.5" style={{ color: item.color }}>{item.icon}</span>
                <div>
                  <p className="text-sm font-medium" style={{ color: '#EAF6FF' }}>{item.text}</p>
                  <p className="text-xs" style={{ color: '#6E8399' }}>{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Gauge — centered on mobile, right-aligned on desktop */}
        <div className="flex items-center justify-center">
          <SecurityScoreGauge score={score} />
        </div>
      </div>
    </div>
  );
}