'use client';
import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ThreatBlip {
  id: string;
  city: string;
  x: number;
  y: number;
  type: string;
  count: number;
  level: 'high' | 'medium' | 'low';
  timestamp: number;
}

const UZBEKISTAN_THREATS: Omit<ThreatBlip, 'id' | 'timestamp'>[] = [
  { city: 'Toshkent, Yunusobod', x: 72, y: 28, type: 'Soxta QR kodlar', count: 47, level: 'high' },
  { city: 'Toshkent, Chilonzor', x: 68, y: 32, type: 'Firibgar qo\'ng\'iroqlar', count: 31, level: 'high' },
  { city: 'Samarqand', x: 52, y: 52, type: 'SMS fishing', count: 18, level: 'medium' },
  { city: 'Buxoro', x: 36, y: 55, type: 'Soxta bank xabarlari', count: 12, level: 'medium' },
  { city: 'Namangan', x: 82, y: 22, type: 'OTP o\'g\'irlash', count: 9, level: 'medium' },
  { city: 'Andijon', x: 88, y: 30, type: 'Deepfake qo\'ng\'iroq', count: 6, level: 'low' },
  { city: "Farg'ona", x: 85, y: 38, type: 'Firibgar bot', count: 14, level: 'medium' },
  { city: 'Qarshi', x: 50, y: 68, type: 'Soxta lotereya', count: 5, level: 'low' },
  { city: 'Nukus', x: 18, y: 38, type: 'Fishing havolalar', count: 3, level: 'low' },
];

const levelColors = {
  high: '#FF4D5E',
  medium: '#FFB800',
  low: '#1FD6FF',
};

export default function LiveThreatMap() {
  const [blips, setBlips] = useState<ThreatBlip[]>(() =>
    UZBEKISTAN_THREATS.map((t, i) => ({ ...t, id: `blip-${i}`, timestamp: Date.now() - i * 3000 }))
  );
  const [activeBlip, setActiveBlip] = useState<ThreatBlip | null>(null);
  const [radarAngle, setRadarAngle] = useState(0);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    let angle = 0;
    const animate = () => {
      angle = (angle + 0.5) % 360;
      setRadarAngle(angle);
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomThreat = UZBEKISTAN_THREATS[Math.floor(Math.random() * UZBEKISTAN_THREATS.length)];
      const updated: ThreatBlip = {
        ...randomThreat,
        id: `blip-${Date.now()}`,
        count: randomThreat.count + Math.floor(Math.random() * 5),
        timestamp: Date.now(),
      };
      setBlips(prev => {
        const filtered = prev.filter(b => b.city !== updated.city);
        return [...filtered, updated];
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="relative rounded-2xl overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(3,7,18,0.98) 0%, rgba(5,15,35,0.95) 100%)',
        border: '1px solid rgba(31,214,255,0.15)',
        boxShadow: '0 0 60px rgba(31,214,255,0.05)',
      }}
    >
      {/* Header */}
      <div className="px-6 pt-5 pb-4 flex items-center justify-between"
        style={{ borderBottom: '1px solid rgba(31,214,255,0.08)' }}>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <motion.div
              className="w-2 h-2 rounded-full"
              style={{ background: '#FF4D5E' }}
              animate={{ opacity: [1, 0.3, 1], scale: [1, 1.4, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />
            <h3 className="text-base font-bold text-white">O'zbekiston Xavf Radari</h3>
          </div>
          <p className="text-xs" style={{ color: 'rgba(155,181,201,0.5)' }}>
            Milliy kiberxavfsizlik monitoring tizimi — real vaqt
          </p>
        </div>
        <div className="flex items-center gap-3">
          {(['high', 'medium', 'low'] as const).map(level => (
            <div key={level} className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ background: levelColors[level] }} />
              <span className="text-xs" style={{ color: 'rgba(155,181,201,0.5)' }}>
                {level === 'high' ? 'Yuqori' : level === 'medium' ? "O'rta" : 'Past'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Map Area */}
      <div className="relative mx-6 my-4 rounded-xl overflow-hidden"
        style={{
          height: '280px',
          background: 'radial-gradient(ellipse at center, rgba(5,20,50,0.9) 0%, rgba(3,7,18,0.95) 100%)',
          border: '1px solid rgba(31,214,255,0.1)',
        }}>

        {/* Grid lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1FD6FF" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Radar sweep */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="radarGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1FD6FF" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#1FD6FF" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Radar circles */}
          {[25, 40, 55].map(r => (
            <circle key={r} cx="50%" cy="50%" r={`${r}%`} fill="none" stroke="rgba(31,214,255,0.08)" strokeWidth="1" />
          ))}
          {/* Sweep line */}
          <line
            x1="50%"
            y1="50%"
            x2={`${50 + 50 * Math.cos((radarAngle - 90) * Math.PI / 180)}%`}
            y2={`${50 + 50 * Math.sin((radarAngle - 90) * Math.PI / 180)}%`}
            stroke="rgba(31,214,255,0.4)"
            strokeWidth="1.5"
          />
          {/* Sweep sector */}
          <path
            d={`M 50% 50% L ${50 + 50 * Math.cos((radarAngle - 90 - 30) * Math.PI / 180)}% ${50 + 50 * Math.sin((radarAngle - 90 - 30) * Math.PI / 180)}% A 50% 50% 0 0 1 ${50 + 50 * Math.cos((radarAngle - 90) * Math.PI / 180)}% ${50 + 50 * Math.sin((radarAngle - 90) * Math.PI / 180)}% Z`}
            fill="url(#radarGrad)"
          />
        </svg>

        {/* Uzbekistan abstract shape */}
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M15,35 L25,28 L40,25 L55,22 L70,20 L85,22 L92,30 L90,42 L82,50 L75,58 L65,65 L55,70 L42,72 L30,68 L20,60 L12,50 Z"
            fill="none" stroke="#1FD6FF" strokeWidth="0.5" />
        </svg>

        {/* Threat Blips */}
        {blips.map((blip) => (
          <motion.button
            key={blip.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            style={{ left: `${blip.x}%`, top: `${blip.y}%` }}
            onClick={() => setActiveBlip(activeBlip?.id === blip.id ? null : blip)}
            whileHover={{ scale: 1.3 }}
          >
            {/* Pulse ring */}
            <motion.div
              className="absolute rounded-full"
              style={{
                width: blip.level === 'high' ? 28 : blip.level === 'medium' ? 22 : 16,
                height: blip.level === 'high' ? 28 : blip.level === 'medium' ? 22 : 16,
                border: `1px solid ${levelColors[blip.level]}`,
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
              animate={{ scale: [1, 2, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, delay: Math.random() * 2 }}
            />
            {/* Core dot */}
            <div
              className="relative rounded-full"
              style={{
                width: blip.level === 'high' ? 10 : blip.level === 'medium' ? 8 : 6,
                height: blip.level === 'high' ? 10 : blip.level === 'medium' ? 8 : 6,
                background: levelColors[blip.level],
                boxShadow: `0 0 12px ${levelColors[blip.level]}`,
              }}
            />
          </motion.button>
        ))}

        {/* Tooltip */}
        <AnimatePresence>
          {activeBlip && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              className="absolute z-20 rounded-xl p-3 min-w-[180px]"
              style={{
                left: `${Math.min(activeBlip.x + 5, 55)}%`,
                top: `${Math.max(activeBlip.y - 20, 5)}%`,
                background: 'rgba(3,7,18,0.95)',
                border: `1px solid ${levelColors[activeBlip.level]}40`,
                boxShadow: `0 0 20px ${levelColors[activeBlip.level]}20`,
                backdropFilter: 'blur(12px)',
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full" style={{ background: levelColors[activeBlip.level] }} />
                <span className="text-xs font-bold text-white">{activeBlip.city}</span>
              </div>
              <p className="text-xs mb-1" style={{ color: 'rgba(155,181,201,0.7)' }}>{activeBlip.type}</p>
              <p className="text-xs font-semibold" style={{ color: levelColors[activeBlip.level] }}>
                {activeBlip.count} ta hodisa aniqlandi
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom threat list */}
      <div className="px-6 pb-5">
        <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'rgba(155,181,201,0.4)' }}>
          Eng faol tahdid hududlari
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {blips.filter(b => b.level === 'high' || b.level === 'medium').slice(0, 4).map((blip) => (
            <div key={blip.id} className="flex items-center gap-3 px-3 py-2 rounded-lg"
              style={{ background: `${levelColors[blip.level]}08`, border: `1px solid ${levelColors[blip.level]}20` }}>
              <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: levelColors[blip.level] }} />
              <div className="min-w-0">
                <p className="text-xs font-medium text-white truncate">{blip.city}</p>
                <p className="text-xs truncate" style={{ color: 'rgba(155,181,201,0.5)' }}>{blip.type}</p>
              </div>
              <span className="ml-auto text-xs font-bold flex-shrink-0" style={{ color: levelColors[blip.level] }}>
                {blip.count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
