'use client';
import React from 'react';

interface RiskGaugeProps {
  score: number;
}

export default function RiskGauge({ score }: RiskGaugeProps) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getColor = (s: number) => s >= 70 ? '#FF4D5E' : s >= 40 ? '#FFC857' : '#00FF9D';
  const getLabel = (s: number) => s >= 70 ? 'Yuqori Xavf' : s >= 40 ? "O'rtacha Xavf" : 'Past Xavf';
  const color = getColor(score);

  return (
    <div className="space-y-3">
      <p className="text-xs font-semibold uppercase tracking-widest text-center" style={{ color: '#6E8399' }}>
        Xavf Darajasi
      </p>
      <div className="relative flex items-center justify-center mx-auto" style={{ width: 'clamp(140px, 35vw, 180px)', height: 'clamp(140px, 35vw, 180px)' }}>
        {/* Glow */}
        <div className="absolute inset-0 rounded-full pointer-events-none" style={{ background: `radial-gradient(ellipse, ${color}15 0%, transparent 70%)` }} />

        <svg viewBox="0 0 180 180" className="absolute inset-0 w-full h-full -rotate-90">
          <circle cx="90" cy="90" r={radius} fill="none" stroke="rgba(31, 214, 255, 0.08)" strokeWidth="10" />
          <circle
            cx="90" cy="90" r={radius}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ filter: `drop-shadow(0 0 6px ${color}80)`, transition: 'stroke-dashoffset 1s cubic-bezier(0.16, 1, 0.3, 1)' }}
          />
        </svg>

        <div className="relative text-center z-10">
          <div className="text-3xl sm:text-4xl font-bold font-mono" style={{ color }}>{score}</div>
          <div className="text-xs font-semibold mt-1" style={{ color }}>{getLabel(score)}</div>
        </div>
      </div>
    </div>
  );
}