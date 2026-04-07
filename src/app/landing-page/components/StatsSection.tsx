'use client';
import React, { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 247000, display: '247K+', label: 'Himoyalangan Foydalanuvchilar', suffix: '', accent: '#00FF9D' },
  { value: 1200000, display: '1.2M+', label: 'Bloklangan Tahdidlar', suffix: '', accent: '#1FD6FF' },
  { value: 98.7, display: '98.7%', label: 'Aniqlash Aniqligi', suffix: '%', accent: '#FFC857' },
  { value: 24, display: '24/7', label: 'Real Vaqtli Himoya', suffix: '/7', accent: '#00FF9D' },
];

export default function StatsSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref?.current) observer?.observe(ref?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="stats" className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: 'linear-gradient(180deg, #0A1628 0%, #030712 100%)' }}>
      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider" style={{ background: 'rgba(31, 214, 255, 0.08)', border: '1px solid rgba(31, 214, 255, 0.2)', color: '#1FD6FF' }}>
            Statistika
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: '#EAF6FF' }}>
            Raqamlar Gapiradi
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#9BB5C9' }}>
            Har kuni minglab O'zbek foydalanuvchilari CyberSafe-UZ bilan himoyalangan.
          </p>
        </div>

        {/* Stats Grid — Asymmetric */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats?.map((stat, index) => (
            <div
              key={`stat-${index}`}
              className={`relative rounded-2xl p-6 sm:p-8 text-center overflow-hidden transition-all duration-300 ${index === 0 ? 'lg:col-span-1' : ''}`}
              style={{
                background: 'rgba(10, 22, 40, 0.7)',
                backdropFilter: 'blur(16px)',
                border: `1px solid rgba(${stat?.accent === '#00FF9D' ? '0,255,157' : stat?.accent === '#1FD6FF' ? '31,214,255' : '255,200,87'}, 0.12)`,
              }}
            >
              {/* Ambient glow */}
              <div className="absolute inset-0 opacity-30 pointer-events-none" style={{ background: `radial-gradient(ellipse at center, ${stat?.accent}10 0%, transparent 70%)` }} />

              {/* Value */}
              <div
                className={`text-4xl sm:text-5xl font-bold font-mono mb-2 transition-all duration-700 ${visible ? 'opacity-100' : 'opacity-0'}`}
                style={{
                  background: `linear-gradient(135deg, ${stat?.accent} 0%, ${stat?.accent}99 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  transitionDelay: `${index * 150}ms`,
                }}
              >
                {stat?.display}
              </div>

              {/* Label */}
              <div className="text-sm font-semibold" style={{ color: '#EAF6FF' }}>
                {stat?.label}
              </div>

              {/* Bottom line */}
              <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${stat?.accent}40, transparent)` }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}