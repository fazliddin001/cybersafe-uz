'use client';
import React from 'react';

export default function HackerTrackerMap() {
  // Mock threat origin points
  const threatPoints = [
    { x: 52, y: 45, size: 8, label: 'Toshkent', count: 247, color: '#FF4D5E' },
    { x: 35, y: 60, size: 5, label: 'Samarqand', count: 89, color: '#FFC857' },
    { x: 65, y: 35, size: 4, label: 'Namangan', count: 56, color: '#FFC857' },
    { x: 25, y: 40, size: 3, label: 'Buxoro', count: 34, color: '#00FF9D' },
    { x: 75, y: 55, size: 3, label: 'Andijon', count: 28, color: '#00FF9D' },
  ];

  return (
    <div
      className="rounded-xl p-6"
      style={{
        background: 'rgba(10, 22, 40, 0.7)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(31, 214, 255, 0.1)',
      }}
    >
      <div className="flex items-center gap-2 mb-5">
        <span className="text-lg">🗺</span>
        <div>
          <h3 className="text-base font-semibold" style={{ color: '#EAF6FF' }}>Hacker Tracker</h3>
          <p className="text-xs" style={{ color: '#6E8399' }}>Tahdid kelib chiqish joylari</p>
        </div>
      </div>
      {/* Map Visualization */}
      <div
        className="relative rounded-xl overflow-hidden mb-4 scanner-line-vertical"
        style={{
          height: '200px',
          background: 'rgba(7, 17, 31, 0.8)',
          border: '1px solid rgba(31, 214, 255, 0.08)',
        }}
      >
        {/* Grid background */}
        <div className="absolute inset-0 cyber-grid-bg-dense opacity-50" />

        {/* Uzbekistan outline (simplified SVG) */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 80" preserveAspectRatio="xMidYMid meet">
          {/* Simplified Uzbekistan shape */}
          <path
            d="M15,30 L25,20 L45,18 L60,22 L75,18 L85,25 L88,35 L80,45 L70,50 L60,55 L45,58 L30,55 L20,48 L15,38 Z"
            fill="rgba(31, 214, 255, 0.04)"
            stroke="rgba(31, 214, 255, 0.2)"
            strokeWidth="0.5"
          />

          {/* Threat points */}
          {threatPoints?.map((point, i) => (
            <g key={i}>
              {/* Pulse ring */}
              <circle
                cx={point?.x} cy={point?.y} r={point?.size + 4}
                fill="none"
                stroke={point?.color}
                strokeWidth="0.5"
                opacity="0.3"
                style={{ animation: `ring-expand 2s ease-out infinite ${i * 0.4}s` }}
              />
              {/* Main dot */}
              <circle
                cx={point?.x} cy={point?.y} r={point?.size / 2}
                fill={point?.color}
                style={{ filter: `drop-shadow(0 0 4px ${point?.color})` }}
              />
            </g>
          ))}
        </svg>

        {/* Legend */}
        <div className="absolute bottom-3 left-3 flex items-center gap-3">
          {[
            { color: '#FF4D5E', label: 'Yuqori' },
            { color: '#FFC857', label: "O'rtacha" },
            { color: '#00FF9D', label: 'Past' },
          ]?.map((item, i) => (
            <div key={i} className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full" style={{ background: item?.color }} />
              <span className="text-xs" style={{ color: '#6E8399' }}>{item?.label}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Top Threat Locations */}
      <div className="space-y-2">
        {threatPoints?.slice(0, 3)?.map((point, i) => (
          <div key={i} className="flex items-center justify-between py-2 border-b" style={{ borderColor: 'rgba(31, 214, 255, 0.06)' }}>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ background: point?.color }} />
              <span className="text-sm" style={{ color: '#9BB5C9' }}>{point?.label}</span>
            </div>
            <span className="text-sm font-semibold font-mono" style={{ color: point?.color }}>{point?.count} ta</span>
          </div>
        ))}
      </div>
      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="rounded-lg p-3 text-center" style={{ background: 'rgba(255, 77, 94, 0.08)', border: '1px solid rgba(255, 77, 94, 0.2)' }}>
          <p className="text-2xl font-bold font-mono" style={{ color: '#FF4D5E' }}>247</p>
          <p className="text-xs" style={{ color: '#6E8399' }}>Jami Urinishlar</p>
        </div>
        <div className="rounded-lg p-3 text-center" style={{ background: 'rgba(255, 200, 87, 0.08)', border: '1px solid rgba(255, 200, 87, 0.2)' }}>
          <p className="text-2xl font-bold font-mono" style={{ color: '#FFC857' }}>189</p>
          <p className="text-xs" style={{ color: '#6E8399' }}>Hisobotlar</p>
        </div>
      </div>
    </div>
  );
}