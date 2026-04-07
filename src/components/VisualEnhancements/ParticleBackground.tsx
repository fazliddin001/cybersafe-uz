'use client';
import React, { useMemo } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  color: string;
}

interface ParticleBackgroundProps {
  count?: number;
  disabled?: boolean;
  className?: string;
}

const COLORS = ['#1FD6FF', '#00FF9D', '#1FD6FF', '#00FF9D', '#FF4D5E'];

function seededRandom(seed: number): number {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

export default function ParticleBackground({
  count = 60,
  disabled = false,
  className = '',
}: ParticleBackgroundProps) {
  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: seededRandom(i * 3) * 100,
      y: seededRandom(i * 3 + 1) * 100,
      size: seededRandom(i * 3 + 2) * 2.5 + 1,
      opacity: seededRandom(i * 7) * 0.35 + 0.05,
      duration: seededRandom(i * 5) * 20 + 15,
      delay: seededRandom(i * 11) * -20,
      color: COLORS[i % COLORS.length],
    }));
  }, [count]);

  if (disabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 overflow-hidden ${className}`}
      style={{ zIndex: 0 }}
    >
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .cybersafe-particle { animation: none !important; }
        }
        @keyframes particle-drift {
          0% { transform: translateY(0px) translateX(0px); opacity: var(--p-opacity); }
          25% { transform: translateY(-30px) translateX(15px); }
          50% { transform: translateY(-15px) translateX(-10px); opacity: calc(var(--p-opacity) * 1.5); }
          75% { transform: translateY(-45px) translateX(8px); }
          100% { transform: translateY(-80px) translateX(0px); opacity: 0; }
        }
      `}</style>
      {particles.map((p) => (
        <div
          key={p.id}
          className="cybersafe-particle absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            opacity: p.opacity,
            '--p-opacity': p.opacity,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}66`,
            animation: `particle-drift ${p.duration}s linear ${p.delay}s infinite`,
            willChange: 'transform, opacity',
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
