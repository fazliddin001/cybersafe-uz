'use client';
import React, { useState, useEffect, useRef } from 'react';

interface ReportedNumber {
  number: string;
  reports: number;
  type: string;
  blockedBy: number;
  time: string;
  status: 'auto-blocked' | 'monitoring';
}

const INITIAL_NUMBERS: ReportedNumber[] = [
  { number: '+998 71 200 00 01', reports: 847, type: 'Soxta bank', blockedBy: 12430, time: '2 daqiqa oldin', status: 'auto-blocked' },
  { number: '+998 90 777 88 99', reports: 523, type: 'Fishing', blockedBy: 8920, time: '7 daqiqa oldin', status: 'auto-blocked' },
  { number: '+998 33 456 78 90', reports: 312, type: 'Scam', blockedBy: 5640, time: '15 daqiqa oldin', status: 'auto-blocked' },
  { number: '+998 95 123 45 67', reports: 89, type: 'Spam', blockedBy: 1230, time: '32 daqiqa oldin', status: 'monitoring' },
];

interface CommunityProtectionNetworkProps {
  onCommunityBlock?: (number: string, blockedBy: number) => void;
  onDangerReport?: (number: string, type: string) => void;
}

export default function CommunityProtectionNetwork({ onCommunityBlock, onDangerReport }: CommunityProtectionNetworkProps) {
  const [totalBlocked, setTotalBlocked] = useState(28220);
  const [totalReports, setTotalReports] = useState(1771);
  const [activeUsers, setActiveUsers] = useState(47832);
  const [numbers, setNumbers] = useState<ReportedNumber[]>(INITIAL_NUMBERS);
  const [newBlockFlash, setNewBlockFlash] = useState(false);
  const callbackCooldown = React.useRef(0);

  // Simulate live community auto-block updates
  useEffect(() => {
    const interval = setInterval(() => {
      const increment = Math.floor(Math.random() * 5) + 1;
      setTotalBlocked((prev) => prev + increment);
      const newReport = Math.random() > 0.7;
      setTotalReports((prev) => prev + (newReport ? 1 : 0));
      setActiveUsers((prev) => prev + (Math.random() > 0.5 ? Math.floor(Math.random() * 3) : -1));

      // Flash effect on new block
      setNewBlockFlash(true);
      setTimeout(() => setNewBlockFlash(false), 600);

      // Update first number's blockedBy count
      setNumbers((prev) =>
        prev.map((n, i) =>
          i === 0 ? { ...n, blockedBy: n.blockedBy + increment } : n
        )
      );

      // Fire callbacks with throttle (every ~15s)
      const now = Date.now();
      if (now - callbackCooldown.current > 15000) {
        callbackCooldown.current = now;
        const target = INITIAL_NUMBERS[Math.floor(Math.random() * INITIAL_NUMBERS.length)];
        if (newReport) {
          onDangerReport?.(target.number, target.type);
        } else {
          onCommunityBlock?.(target.number, 28220 + increment);
        }
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [onCommunityBlock, onDangerReport]);

  const formatNumber = (n: number) =>
    n >= 1000 ? `${(n / 1000).toFixed(1)}K` : n.toString();

  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{
        background: 'rgba(10, 22, 40, 0.8)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(31, 214, 255, 0.15)',
      }}
    >
      {/* Header */}
      <div
        className="px-5 py-4 flex items-center justify-between"
        style={{ borderBottom: '1px solid rgba(31, 214, 255, 0.1)' }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ background: 'rgba(31, 214, 255, 0.1)', border: '1px solid rgba(31, 214, 255, 0.2)' }}
          >
            <span className="text-lg">🌐</span>
          </div>
          <div>
            <h3 className="text-sm font-semibold" style={{ color: '#EAF6FF' }}>
              Jamiyat Himoya Tarmog'i
            </h3>
            <p className="text-xs" style={{ color: '#6E8399' }}>
              Avtomatik bloklash tizimi
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: '#00FF9D', boxShadow: '0 0 6px #00FF9D', animation: 'pulse-threat 2s ease-in-out infinite' }}
          />
          <span className="text-xs font-semibold" style={{ color: '#00FF9D' }}>Jonli</span>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 divide-x" style={{ borderBottom: '1px solid rgba(31, 214, 255, 0.08)', divideColor: 'rgba(31, 214, 255, 0.08)' }}>
        {[
          { label: 'Bloklangan', value: formatNumber(totalBlocked), color: '#FF4D5E', icon: '🚫', flash: newBlockFlash },
          { label: 'Hisobotlar', value: formatNumber(totalReports), color: '#FFC857', icon: '🚩', flash: false },
          { label: 'Foydalanuvchi', value: formatNumber(activeUsers), color: '#1FD6FF', icon: '👥', flash: false },
        ].map((stat, i) => (
          <div
            key={i}
            className="px-4 py-3 text-center transition-all duration-300"
            style={{
              background: stat.flash ? `${stat.color}08` : 'transparent',
              borderRight: i < 2 ? '1px solid rgba(31, 214, 255, 0.08)' : 'none',
            }}
          >
            <div className="text-base mb-0.5">{stat.icon}</div>
            <div
              className="text-lg font-bold font-mono transition-all duration-300"
              style={{
                color: stat.color,
                textShadow: stat.flash ? `0 0 12px ${stat.color}` : 'none',
              }}
            >
              {stat.value}
            </div>
            <div className="text-xs" style={{ color: '#6E8399' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* How it works */}
      <div
        className="mx-4 mt-4 mb-3 rounded-lg px-4 py-3"
        style={{ background: 'rgba(0, 255, 157, 0.04)', border: '1px solid rgba(0, 255, 157, 0.12)' }}
      >
        <p className="text-xs leading-relaxed" style={{ color: '#9BB5C9' }}>
          <span className="font-semibold" style={{ color: '#00FF9D' }}>🛡 Avtomatik himoya: </span>
          Biror foydalanuvchi shubhali raqamni bloklasa, <strong style={{ color: '#EAF6FF' }}>barcha foydalanuvchilar</strong> uchun o'sha raqam avtomatik bloklanadi. Hacker hujumini oldini olish uchun jamiyat kuchi ishlatiladi.
        </p>
      </div>

      {/* Auto-blocked numbers list */}
      <div className="px-4 pb-4 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: '#6E8399' }}>
          So'nggi Avtomatik Bloklangan Raqamlar
        </p>
        {numbers.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between rounded-lg px-3 py-2.5 transition-all duration-200 group"
            style={{
              background: index === 0 && newBlockFlash
                ? 'rgba(255, 77, 94, 0.08)'
                : 'rgba(255, 255, 255, 0.02)',
              border: `1px solid ${index === 0 && newBlockFlash ? 'rgba(255, 77, 94, 0.2)' : 'rgba(255, 255, 255, 0.04)'}`,
            }}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-xs"
                style={{
                  background: item.status === 'auto-blocked' ? 'rgba(255, 77, 94, 0.1)' : 'rgba(255, 200, 87, 0.1)',
                  border: `1px solid ${item.status === 'auto-blocked' ? 'rgba(255, 77, 94, 0.2)' : 'rgba(255, 200, 87, 0.2)'}`,
                }}
              >
                {item.status === 'auto-blocked' ? '🚫' : '👁'}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold font-mono truncate" style={{ color: '#EAF6FF' }}>
                  {item.number}
                </p>
                <p className="text-xs truncate" style={{ color: '#6E8399' }}>
                  {item.type} · {item.time}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 ml-2">
              <div className="text-right">
                <p
                  className="text-xs font-bold font-mono"
                  style={{ color: item.status === 'auto-blocked' ? '#FF4D5E' : '#FFC857' }}
                >
                  {formatNumber(item.blockedBy)}
                </p>
                <p className="text-xs" style={{ color: '#6E8399' }}>blok</p>
              </div>
              <span
                className="text-xs px-2 py-0.5 rounded-full font-semibold"
                style={{
                  background: item.status === 'auto-blocked' ? 'rgba(255, 77, 94, 0.1)' : 'rgba(255, 200, 87, 0.1)',
                  color: item.status === 'auto-blocked' ? '#FF4D5E' : '#FFC857',
                  border: `1px solid ${item.status === 'auto-blocked' ? 'rgba(255, 77, 94, 0.2)' : 'rgba(255, 200, 87, 0.2)'}`,
                }}
              >
                {item.status === 'auto-blocked' ? 'Bloklandi' : 'Kuzatilmoqda'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
