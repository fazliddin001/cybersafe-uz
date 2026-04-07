'use client';
import React, { useState, useEffect } from 'react';
import { useSwarmStore } from '@/store/useSwarmStore';

export default function PersonalShieldImpact() {
  const { globalThreats, protectedCitizens } = useSwarmStore();
  const [blockedWhileSleeping] = useState(4);
  const [shimmer, setShimmer] = useState(false);

  useEffect(() => {
    setShimmer(true);
    const t = setTimeout(() => setShimmer(false), 600);
    return () => clearTimeout(t);
  }, [globalThreats?.length]);

  const neutralizedCount = globalThreats?.filter((t) => t?.neutralized)?.length;

  return (
    <div
      className="relative rounded-2xl overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(0,20,40,0.95) 0%, rgba(0,10,25,0.98) 100%)',
        border: '1px solid rgba(0,200,255,0.15)',
        boxShadow: '0 8px 40px rgba(0,0,0,0.6), 0 0 60px rgba(0,100,200,0.06), inset 0 1px 0 rgba(255,255,255,0.05)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Shimmer overlay on new threat */}
      {shimmer && (
        <div
          className="absolute inset-0 pointer-events-none z-20 rounded-2xl"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(0,255,150,0.06) 50%, transparent 100%)',
            animation: 'shimmer 0.6s ease-out',
          }}
        />
      )}
      {/* Top glow accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(0,200,255,0.5), rgba(0,255,150,0.3), transparent)' }}
      />
      {/* Corner decoration */}
      <div
        className="absolute top-0 right-0 w-32 h-32 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at top right, rgba(0,200,255,0.08) 0%, transparent 70%)',
        }}
      />
      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, rgba(0,200,255,0.15), rgba(0,100,200,0.1))',
              border: '1px solid rgba(0,200,255,0.25)',
              boxShadow: '0 0 16px rgba(0,200,255,0.1)',
            }}
          >
            <span className="text-xl">🛡️</span>
          </div>
          <div>
            <h3 className="text-base font-bold" style={{ color: '#e0f0ff' }}>
              Tarmoq sizni qanday himoya qildi?
            </h3>
            <p className="text-xs mt-0.5" style={{ color: '#3a6a8a' }}>Shaxsiy himoya hisoboti</p>
          </div>
        </div>

        {/* Main insight */}
        <div
          className="rounded-xl p-4 mb-4"
          style={{
            background: 'linear-gradient(135deg, rgba(0,255,150,0.06), rgba(0,200,100,0.03))',
            border: '1px solid rgba(0,255,150,0.12)',
          }}
        >
          <div className="flex items-start gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
              style={{ background: 'rgba(0,255,150,0.1)', border: '1px solid rgba(0,255,150,0.2)' }}
            >
              <span className="text-sm">😴</span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: '#a0c8d8' }}>
              Siz uxlayotganingizda, tarmoq sizning raqamingizga qilinmoqchi bo&apos;lgan{' '}
              <span className="font-bold" style={{ color: '#00ff88' }}>
                {blockedWhileSleeping} ta yangi firibgar botni
              </span>{' '}
              aniqladi va fosh qildi.
            </p>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            { value: neutralizedCount?.toString(), label: 'Bugun bloklandi', color: '#ff6080', bg: 'rgba(255,60,80,0.08)', border: 'rgba(255,60,80,0.15)' },
            { value: blockedWhileSleeping?.toString(), label: 'Uxlayotganda', color: '#00ffc8', bg: 'rgba(0,255,200,0.06)', border: 'rgba(0,255,200,0.12)' },
            { value: '100%', label: 'Himoya darajasi', color: '#00ff88', bg: 'rgba(0,255,136,0.06)', border: 'rgba(0,255,136,0.12)' },
          ]?.map((s, i) => (
            <div
              key={i}
              className="rounded-xl p-3 text-center"
              style={{ background: s?.bg, border: `1px solid ${s?.border}` }}
            >
              <div className="text-xl font-black font-mono" style={{ color: s?.color, textShadow: `0 0 12px ${s?.color}60` }}>
                {s?.value}
              </div>
              <div className="text-xs mt-1 leading-tight" style={{ color: '#3a6070' }}>{s?.label}</div>
            </div>
          ))}
        </div>

        {/* Community line */}
        <div
          className="flex items-center gap-2 rounded-lg px-3 py-2"
          style={{ background: 'rgba(0,100,200,0.06)', border: '1px solid rgba(0,100,200,0.1)' }}
        >
          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 animate-pulse" style={{ background: '#00aaff', boxShadow: '0 0 6px #00aaff' }} />
          <p className="text-xs" style={{ color: '#4a7a9a' }}>
            Siz{' '}
            <span className="font-semibold" style={{ color: '#00aaff' }}>
              {protectedCitizens?.toLocaleString()}
            </span>{' '}
            foydalanuvchidan iborat milliy himoya tarmog&apos;ining bir qismidasiz.
          </p>
        </div>
      </div>
    </div>
  );
}
