'use client';
import React, { useEffect, useState } from 'react';

const insights = [
  {
    type: 'warning',
    title: 'Yangi Scam Namunasi Aniqlandi',
    message: 'So\'nggi 24 soatda "Kapitalbank xodimi" sifatida qo\'ng\'iroq qiluvchi raqamlar 340% oshdi. Ehtiyot bo\'ling.',
    time: '5 daqiqa oldin',
    confidence: 94,
  },
  {
    type: 'info',
    title: 'Himoya Yangilandi',
    message: 'AI modeli yangi 1,247 ta scam raqamni bazaga qo\'shdi. Sizning himoyangiz kuchaytirildi.',
    time: '1 soat oldin',
    confidence: 99,
  },
  {
    type: 'success',
    title: 'Xavfli Qo\'ng\'iroq Bloklandi',
    message: 'Bugun 3 ta yuqori xavfli qo\'ng\'iroq avtomatik bloklandi. Hech qanday ma\'lumot o\'g\'irlanmadi.',
    time: '2 soat oldin',
    confidence: 97,
  },
];

const typeConfig = {
  warning: { color: '#FFC857', bg: 'rgba(255,200,87,0.08)', border: 'rgba(255,200,87,0.2)', icon: '⚠️' },
  info: { color: '#1FD6FF', bg: 'rgba(31,214,255,0.08)', border: 'rgba(31,214,255,0.2)', icon: '🤖' },
  success: { color: '#00FF9D', bg: 'rgba(0,255,157,0.08)', border: 'rgba(0,255,157,0.2)', icon: '✅' },
};

export default function AIInsightCard() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [typing, setTyping] = useState(true);
  const [displayText, setDisplayText] = useState('');

  const current = insights[currentIndex];

  useEffect(() => {
    setTyping(true);
    setDisplayText('');
    let i = 0;
    const interval = setInterval(() => {
      if (i < current.message.length) {
        setDisplayText(current.message.slice(0, i + 1));
        i++;
      } else {
        setTyping(false);
        clearInterval(interval);
      }
    }, 18);
    return () => clearInterval(interval);
  }, [currentIndex, current.message]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % insights.length);
    }, 8000);
    return () => clearTimeout(timer);
  }, [currentIndex]);

  const cfg = typeConfig[current.type as keyof typeof typeConfig];

  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: 'rgba(10,22,40,0.7)', border: '1px solid rgba(31,214,255,0.1)' }}>
      {/* Header */}
      <div className="p-5 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(31,214,255,0.08)' }}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(31,214,255,0.1)', border: '1px solid rgba(31,214,255,0.2)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="2">
              <path d="M12 2a10 10 0 100 20 10 10 0 000-20z" />
              <path d="M12 8v4l3 3" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-semibold" style={{ color: '#EAF6FF' }}>AI Tahlil</h3>
            <p className="text-xs" style={{ color: '#6E8399' }}>Aqlli tavsiyalar</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {insights.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className="w-1.5 h-1.5 rounded-full transition-all duration-300"
              style={{ background: i === currentIndex ? '#1FD6FF' : 'rgba(31,214,255,0.2)' }}
            />
          ))}
        </div>
      </div>

      {/* Insight Content */}
      <div className="p-5">
        <div className="rounded-xl p-4 mb-4" style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
          <div className="flex items-start gap-3">
            <span className="text-xl flex-shrink-0">{cfg.icon}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-semibold" style={{ color: cfg.color }}>{current.title}</span>
                <span className="text-xs" style={{ color: '#6E8399' }}>{current.time}</span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: '#9BB5C9' }}>
                {displayText}
                {typing && <span className="inline-block w-0.5 h-3 ml-0.5 animate-pulse" style={{ background: cfg.color }} />}
              </p>
            </div>
          </div>
        </div>

        {/* Confidence */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs" style={{ color: '#6E8399' }}>AI Ishonch Darajasi</span>
          <span className="text-xs font-bold font-mono" style={{ color: cfg.color }}>{current.confidence}%</span>
        </div>
        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(31,214,255,0.1)' }}>
          <div
            className="h-full rounded-full transition-all duration-1000"
            style={{ width: `${current.confidence}%`, background: `linear-gradient(90deg, ${cfg.color}, ${cfg.color}99)` }}
          />
        </div>
      </div>
    </div>
  );
}
