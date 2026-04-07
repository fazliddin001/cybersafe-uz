'use client';
import React from 'react';

interface AIAnalysisPanelProps {
  callerNumber: string;
  riskScore: number;
  scamType: string;
}

export default function AIAnalysisPanel({ callerNumber, riskScore, scamType }: AIAnalysisPanelProps) {
  const indicators = [
    { label: 'Scam bazasida topildi', value: '247 marta hisobot', status: 'danger' },
    { label: 'Bank impersonation', value: 'Aniqlandi', status: 'danger' },
    { label: 'Spoofing pattern', value: 'Mos keladi', status: 'danger' },
    { label: 'Qo\'ng\'iroq vaqti', value: 'Shubhali (ish soatidan tashqari)', status: 'warning' },
    { label: 'Foydalanuvchi hisobotlari', value: '189 kishi', status: 'danger' },
    { label: 'AI ishonch darajasi', value: '98.7%', status: 'info' },
  ];

  const statusColors = {
    danger: { color: '#FF4D5E', bg: 'rgba(255, 77, 94, 0.08)', border: 'rgba(255, 77, 94, 0.2)' },
    warning: { color: '#FFC857', bg: 'rgba(255, 200, 87, 0.08)', border: 'rgba(255, 200, 87, 0.2)' },
    info: { color: '#1FD6FF', bg: 'rgba(31, 214, 255, 0.08)', border: 'rgba(31, 214, 255, 0.2)' },
  };

  return (
    <div className="h-full space-y-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(31, 214, 255, 0.1)', border: '1px solid rgba(31, 214, 255, 0.25)' }}>
          <span className="text-lg">🤖</span>
        </div>
        <div>
          <h3 className="text-base font-semibold" style={{ color: '#EAF6FF' }}>AI Tahlil</h3>
          <p className="text-xs" style={{ color: '#6E8399' }}>Real vaqtli xavf baholash</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: 'rgba(255, 77, 94, 0.1)', border: '1px solid rgba(255, 77, 94, 0.3)' }}>
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#FF4D5E' }} />
          <span className="text-xs font-semibold" style={{ color: '#FF4D5E' }}>Yuqori Xavf</span>
        </div>
      </div>

      {/* Analysis Content */}
      <div
        className="rounded-xl p-5 space-y-4 scanner-line"
        style={{
          background: 'rgba(7, 17, 31, 0.6)',
          border: '1px solid rgba(31, 214, 255, 0.08)',
        }}
      >
        <div className="space-y-3">
          <div className="flex items-start gap-2.5 p-3 rounded-lg" style={{ background: 'rgba(255, 77, 94, 0.06)', border: '1px solid rgba(255, 77, 94, 0.15)' }}>
            <span className="text-sm flex-shrink-0">⚠</span>
            <p className="text-sm leading-relaxed" style={{ color: '#9BB5C9' }}>
              Bu qo'ng'iroq <span className="font-semibold" style={{ color: '#FF4D5E' }}>yuqori xavfli</span> deb baholandi.
              AI tizimimiz {callerNumber} raqamini scam bazamizda topdi va bu raqam{' '}
              <span className="font-semibold" style={{ color: '#EAF6FF' }}>247 marta</span> hisobot qilingan.
            </p>
          </div>

          <div className="flex items-start gap-2.5 p-3 rounded-lg" style={{ background: 'rgba(255, 200, 87, 0.06)', border: '1px solid rgba(255, 200, 87, 0.15)' }}>
            <span className="text-sm flex-shrink-0">🛡</span>
            <p className="text-sm leading-relaxed" style={{ color: '#9BB5C9' }}>
              Bu qo'ng'iroq <span className="font-semibold" style={{ color: '#FFC857' }}>{scamType}</span> turiga mos keladi.
              Firibgarlar bankdan qo'ng'iroq qilgandek ko'rsatib, karta ma'lumotlaringiz yoki PIN kodingizni so'rashadi.
            </p>
          </div>

          <div className="flex items-start gap-2.5 p-3 rounded-lg" style={{ background: 'rgba(31, 214, 255, 0.06)', border: '1px solid rgba(31, 214, 255, 0.15)' }}>
            <span className="text-sm flex-shrink-0">💡</span>
            <p className="text-sm leading-relaxed" style={{ color: '#9BB5C9' }}>
              <span className="font-semibold" style={{ color: '#1FD6FF' }}>Tavsiya:</span>{' '}
              Bu qo'ng'iroqni qabul qilmang. Agar bankingizdan qo'ng'iroq kutayotgan bo'lsangiz,
              bankingizning rasmiy raqamiga o'zingiz qo'ng'iroq qiling va tasdiqlang.
            </p>
          </div>
        </div>

        {/* AI Confidence */}
        <div className="pt-3 border-t" style={{ borderColor: 'rgba(31, 214, 255, 0.08)' }}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs" style={{ color: '#6E8399' }}>AI Ishonch Darajasi</span>
            <span className="text-xs font-bold" style={{ color: '#1FD6FF' }}>98.7%</span>
          </div>
          <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(31, 214, 255, 0.1)' }}>
            <div className="h-full rounded-full" style={{ width: '98.7%', background: 'linear-gradient(90deg, #1FD6FF, #00FF9D)', boxShadow: '0 0 8px rgba(31, 214, 255, 0.5)' }} />
          </div>
        </div>
      </div>

      {/* Threat Indicators Grid */}
      <div className="grid grid-cols-2 gap-2">
        {indicators.map((ind, i) => {
          const cfg = statusColors[ind.status as keyof typeof statusColors];
          return (
            <div key={i} className="rounded-lg p-3" style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
              <p className="text-xs mb-1" style={{ color: '#6E8399' }}>{ind.label}</p>
              <p className="text-xs font-semibold" style={{ color: cfg.color }}>{ind.value}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}