'use client';
import React from 'react';

interface SecurityScoreGaugeProps {
  score: number;
}

export default function SecurityScoreGauge({ score }: SecurityScoreGaugeProps) {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  
  const getColor = (s: number) => s >= 80 ? '#00FF9D' : s >= 50 ? '#FFC857' : '#FF4D5E';
  const color = getColor(score);

  return (
    <div className="relative flex items-center justify-center" style={{ width: 'clamp(160px, 40vw, 224px)', height: 'clamp(160px, 40vw, 224px)' }}>
      {/* Outer glow ring */}
      <div className="absolute inset-0 rounded-full opacity-20" style={{ background: `radial-gradient(ellipse, ${color}30 0%, transparent 70%)` }} />
      
      <svg viewBox="0 0 224 224" className="absolute inset-0 w-full h-full -rotate-90">
        {/* Background track */}
        <circle
          cx="112" cy="112" r={radius}
          fill="none"
          stroke="rgba(31, 214, 255, 0.08)"
          strokeWidth="12"
        />
        {/* Progress arc */}
        <circle
          cx="112" cy="112" r={radius}
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{
            filter: `drop-shadow(0 0 8px ${color}80)`,
            transition: 'stroke-dashoffset 1s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      </svg>

      {/* Center Content */}
      <div className="relative text-center z-10">
        <div className="text-4xl sm:text-5xl font-bold font-mono" style={{ color }}>
          {score}
        </div>
        <div className="text-xs font-medium mt-1" style={{ color: '#6E8399' }}>
          / 100
        </div>
        <div className="text-xs font-semibold mt-1" style={{ color }}>
          {score >= 80 ? 'Yuqori' : score >= 50 ? "O'rtacha" : 'Past'}
        </div>
      </div>
    </div>
  );
}