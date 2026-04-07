'use client';
import React from 'react';

const metrics = [
  {
    label: 'Faol Tahdidlar',
    value: '3',
    change: '+2',
    trend: 'up',
    color: '#FF4D5E',
    bg: 'rgba(255, 77, 94, 0.08)',
    border: 'rgba(255, 77, 94, 0.2)',
    icon: '⚠',
    description: 'Oxirgi 24 soatda',
  },
  {
    label: "Bugun Bloklangan",
    value: '12',
    change: '-3',
    trend: 'down',
    color: '#FFC857',
    bg: 'rgba(255, 200, 87, 0.08)',
    border: 'rgba(255, 200, 87, 0.2)',
    icon: '🚫',
    description: 'Shubhali qo\'ng\'iroqlar',
  },
  {
    label: 'Tahlil Qilingan',
    value: '247',
    change: '+18',
    trend: 'up',
    color: '#1FD6FF',
    bg: 'rgba(31, 214, 255, 0.08)',
    border: 'rgba(31, 214, 255, 0.2)',
    icon: '🔍',
    description: 'Qo\'ng\'iroqlar soni',
  },
  {
    label: 'Himoya Darajasi',
    value: '99.2%',
    change: 'Real vaqt',
    trend: 'neutral',
    color: '#00FF9D',
    bg: 'rgba(0, 255, 157, 0.08)',
    border: 'rgba(0, 255, 157, 0.2)',
    icon: '🛡',
    description: 'Avtomatik yangilanish',
  },
];

export default function MetricsGrid() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {metrics?.map((metric, index) => (
        <div
          key={`metric-${index}`}
          className="relative rounded-xl p-3 sm:p-5 transition-all duration-300 overflow-hidden group"
          style={{
            background: metric?.bg,
            backdropFilter: 'blur(16px)',
            border: `1px solid ${metric?.border}`,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = `0 8px 24px rgba(0,0,0,0.3), 0 0 20px ${metric?.color}20`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          {/* Ambient glow */}
          <div className="absolute top-0 right-0 w-20 h-20 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: `radial-gradient(ellipse, ${metric?.color}20 0%, transparent 70%)` }} />

          <div className="flex items-start justify-between mb-2 sm:mb-3">
            <span className="text-xl sm:text-2xl">{metric?.icon}</span>
            {metric?.trend !== 'neutral' && (
              <span className="text-xs font-semibold px-1.5 sm:px-2 py-0.5 rounded-full" style={{ background: `${metric?.color}15`, color: metric?.color, border: `1px solid ${metric?.color}30` }}>
                {metric?.trend === 'up' ? '↑' : '↓'} {metric?.change}
              </span>
            )}
          </div>

          <div className="space-y-0.5 sm:space-y-1">
            <p className="text-xs font-medium uppercase tracking-wider leading-tight" style={{ color: '#6E8399' }}>
              {metric?.label}
            </p>
            <p className="text-2xl sm:text-3xl font-bold font-mono" style={{ color: metric?.color }}>
              {metric?.value}
            </p>
            <p className="text-xs hidden sm:block" style={{ color: '#6E8399' }}>
              {metric?.description}
            </p>
          </div>

          {/* Bottom line */}
          <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${metric?.color}40, transparent)` }} />
        </div>
      ))}
    </div>
  );
}