'use client';
import React from 'react';

type LogoVariant = 'primary' | 'icon' | 'favicon' | 'monochrome' | 'dark';

interface CyberSafeLogoProps {
  variant?: LogoVariant;
  size?: number;
  className?: string;
}

// Icon-only: CS monogram in shield
function ShieldIcon({ size = 32, neonBlue = '#1FD6FF', neonGreen = '#00FF9D', textColor = '#EAF6FF', glow = true, idSuffix = 'default' }: {
  size?: number; neonBlue?: string; neonGreen?: string; textColor?: string; glow?: boolean; idSuffix?: string;
}) {
  const id = `cs-logo-${idSuffix}`;
  return (
    <svg width={size} height={size} viewBox="0 0 40 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={neonBlue} />
          <stop offset="100%" stopColor={neonGreen} />
        </linearGradient>
        {glow && (
          <filter id={`${id}-glow`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        )}
      </defs>
      {/* Shield shape */}
      <path
        d="M20 2L4 8v12c0 10 7.2 18.4 16 21.2C28.8 38.4 36 30 36 20V8L20 2z"
        fill="rgba(31,214,255,0.08)"
        stroke={`url(#${id}-grad)`}
        strokeWidth="1.5"
        strokeLinejoin="round"
        filter={glow ? `url(#${id}-glow)` : undefined}
      />
      {/* C letter */}
      <text
        x="9"
        y="26"
        fontFamily="'SF Pro Display', 'Inter', system-ui, sans-serif"
        fontWeight="800"
        fontSize="14"
        fill={neonBlue}
        letterSpacing="-1"
      >C</text>
      {/* S letter */}
      <text
        x="20"
        y="26"
        fontFamily="'SF Pro Display', 'Inter', system-ui, sans-serif"
        fontWeight="800"
        fontSize="14"
        fill={neonGreen}
        letterSpacing="-1"
      >S</text>
      {/* Checkmark at bottom */}
      <path
        d="M15 33l3 3 7-7"
        stroke={neonGreen}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />
      {/* Circuit line accent */}
      <path
        d="M6 16h3v3h2"
        stroke={neonBlue}
        strokeWidth="0.8"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}

export default function CyberSafeLogo({ variant = 'primary', size = 32, className = '' }: CyberSafeLogoProps) {
  if (variant === 'icon' || variant === 'favicon') {
    return (
      <div className={className}>
        <ShieldIcon size={size} idSuffix="icon" />
      </div>
    );
  }

  if (variant === 'monochrome') {
    return (
      <div className={`flex items-center gap-2.5 ${className}`}>
        <ShieldIcon size={size} neonBlue="#030712" neonGreen="#030712" textColor="#030712" glow={false} idSuffix="mono" />
        <div className="flex flex-col leading-none">
          <span style={{
            fontFamily: "'SF Pro Display', 'Inter', system-ui, sans-serif",
            fontWeight: 700,
            fontSize: size * 0.5,
            color: '#030712',
            letterSpacing: '-0.02em',
          }}>
            CyberSafe
          </span>
          <span style={{
            fontFamily: "'SF Pro Display', 'Inter', system-ui, sans-serif",
            fontWeight: 500,
            fontSize: size * 0.28,
            color: '#6E8399',
            letterSpacing: '0.05em',
          }}>
            PLATFORM
          </span>
        </div>
      </div>
    );
  }

  // primary & dark variants
  const neonBlue = '#1FD6FF';
  const neonGreen = '#00FF9D';

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <ShieldIcon size={size} neonBlue={neonBlue} neonGreen={neonGreen} idSuffix="primary" />
      <div className="flex flex-col leading-none">
        <span style={{
          fontFamily: "'SF Pro Display', 'Inter', system-ui, sans-serif",
          fontWeight: 700,
          fontSize: size * 0.5,
          letterSpacing: '-0.02em',
          lineHeight: 1.1,
        }}>
          <span style={{ color: neonBlue }}>Cyber</span>
          <span style={{ color: neonGreen }}>Safe</span>
        </span>
        <span style={{
          fontFamily: "'SF Pro Display', 'Inter', system-ui, sans-serif",
          fontWeight: 500,
          fontSize: size * 0.28,
          color: '#6E8399',
          letterSpacing: '0.08em',
        }}>
          -UZ PLATFORM
        </span>
      </div>
    </div>
  );
}
