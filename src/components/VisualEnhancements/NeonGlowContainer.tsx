'use client';
import React from 'react';

interface NeonGlowContainerProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  variant?: 'cyan' | 'green' | 'red' | 'mixed';
}

const ORBS = {
  cyan: [
    { color: '#1FD6FF', top: '10%', left: '5%', size: 320, delay: '0s' },
    { color: '#1FD6FF', top: '60%', right: '8%', size: 240, delay: '3s' },
  ],
  green: [
    { color: '#00FF9D', top: '20%', left: '15%', size: 280, delay: '1s' },
    { color: '#00FF9D', top: '70%', right: '10%', size: 200, delay: '4s' },
  ],
  red: [
    { color: '#FF4D5E', top: '15%', left: '10%', size: 260, delay: '0.5s' },
    { color: '#FF4D5E', top: '65%', right: '12%', size: 220, delay: '2.5s' },
  ],
  mixed: [
    { color: '#1FD6FF', top: '8%', left: '3%', size: 300, delay: '0s' },
    { color: '#00FF9D', top: '55%', right: '5%', size: 260, delay: '2s' },
    { color: '#FF4D5E', top: '80%', left: '40%', size: 180, delay: '4s' },
  ],
};

export default function NeonGlowContainer({
  children,
  className = '',
  style = {},
  variant = 'mixed',
}: NeonGlowContainerProps) {
  const orbs = ORBS[variant];

  return (
    <div className={`relative overflow-hidden ${className}`} style={style}>
      {/* Ambient orbs */}
      {orbs.map((orb, i) => (
        <div
          key={i}
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: orb.top,
            left: 'left' in orb ? orb.left : undefined,
            right: 'right' in orb ? (orb as { right?: string }).right : undefined,
            width: orb.size,
            height: orb.size,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${orb.color}22 0%, ${orb.color}08 50%, transparent 70%)`,
            filter: 'blur(40px)',
            animation: `neon-float 8s ease-in-out infinite`,
            animationDelay: orb.delay,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
      ))}
      {/* Content sits above orbs */}
      <div className="relative" style={{ zIndex: 1 }}>
        {children}
      </div>
    </div>
  );
}
