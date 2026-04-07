'use client';
import React from 'react';

interface ThreatEvent {
  id: string;
  type: 'blocked' | 'detected' | 'reported';
  title: string;
  time: string;
  severity: 'high' | 'medium' | 'low';
}

const mockEvents: ThreatEvent[] = [
  { id: 'e1', type: 'blocked', title: "Soxta bank qo'ng'irog'i bloklandi", time: '10 daqiqa oldin', severity: 'high' },
  { id: 'e2', type: 'detected', title: 'Phishing urinishi aniqlandi', time: '1 soat oldin', severity: 'medium' },
  { id: 'e3', type: 'reported', title: "Noma'lum raqam hisobot qilindi", time: '2 soat oldin', severity: 'low' },
  { id: 'e4', type: 'blocked', title: "Sovg'a firibgarligi bloklandi", time: '3 soat oldin', severity: 'high' },
  { id: 'e5', type: 'detected', title: 'Kredit scam aniqlandi', time: '5 soat oldin', severity: 'medium' },
];

const severityConfig = {
  high: { color: '#FF4D5E', bg: 'rgba(255, 77, 94, 0.1)', border: 'rgba(255, 77, 94, 0.25)', icon: '⚠' },
  medium: { color: '#FFC857', bg: 'rgba(255, 200, 87, 0.1)', border: 'rgba(255, 200, 87, 0.25)', icon: '⚡' },
  low: { color: '#00FF9D', bg: 'rgba(0, 255, 157, 0.1)', border: 'rgba(0, 255, 157, 0.25)', icon: '✓' },
};

const typeLabel = {
  blocked: 'Bloklandi',
  detected: 'Aniqlandi',
  reported: 'Hisobot',
};

export default function ThreatTimeline() {
  return (
    <div
      className="rounded-xl p-6 h-full"
      style={{
        background: 'rgba(10, 22, 40, 0.7)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(31, 214, 255, 0.1)',
      }}
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-base font-semibold" style={{ color: '#EAF6FF' }}>Tahdid Tarixi</h2>
          <p className="text-xs mt-0.5" style={{ color: '#6E8399' }}>Oxirgi hodisalar</p>
        </div>
        <button className="text-xs font-medium transition-colors" style={{ color: '#1FD6FF' }}>
          Barchasini Ko'rish
        </button>
      </div>

      <div className="space-y-1">
        {mockEvents.map((event, index) => {
          const cfg = severityConfig[event.severity];
          return (
            <div key={event.id} className="relative flex items-start gap-3 py-3">
              {/* Timeline line */}
              {index < mockEvents.length - 1 && (
                <div className="absolute left-4 top-10 bottom-0 w-px" style={{ background: 'rgba(31, 214, 255, 0.08)' }} />
              )}

              {/* Icon */}
              <div className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm z-10" style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
                {cfg.icon}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium leading-tight" style={{ color: '#EAF6FF' }}>{event.title}</p>
                  <span className="text-xs flex-shrink-0 px-1.5 py-0.5 rounded font-medium" style={{ background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}` }}>
                    {typeLabel[event.type]}
                  </span>
                </div>
                <p className="text-xs mt-1" style={{ color: '#6E8399' }}>{event.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}