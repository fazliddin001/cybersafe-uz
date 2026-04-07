'use client';
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface InterceptedCall {
  id: string;
  number: string;
  time: string;
  type: string;
}

export default function AICallInterceptor() {
  const [interceptedToday, setInterceptedToday] = useState(2);
  const [recentBlocks, setRecentBlocks] = useState<InterceptedCall[]>([
    { id: '1', number: '+998 90 ***  45 67', time: '09:14', type: 'Bot qo\'ng\'irog\'i' },
    { id: '2', number: '+998 71 *** 56 78', time: '07:32', type: 'Firibgar AI' },
  ]);
  const [pulsing, setPulsing] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const prefixes = ['90', '91', '93', '95', '97'];
      const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
      const types = ["Bot qo\'ng\'irog\'i", 'Firibgar AI', 'Deepfake Ovoz', 'Avtomatik Spam'];
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const newCall: InterceptedCall = {
        id: `call-${Date.now()}`,
        number: `+998 ${prefix} *** ${Math.floor(Math.random() * 90 + 10)} ${Math.floor(Math.random() * 90 + 10)}`,
        time: timeStr,
        type: types[Math.floor(Math.random() * types.length)],
      };
      setPulsing(true);
      setTimeout(() => setPulsing(false), 1200);
      setInterceptedToday(prev => prev + 1);
      setRecentBlocks(prev => [newCall, ...prev].slice(0, 3));
    }, 18000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative rounded-2xl p-6 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(3,7,18,0.95) 0%, rgba(10,20,40,0.9) 100%)',
        border: '1px solid rgba(31,214,255,0.18)',
        boxShadow: '0 0 40px rgba(31,214,255,0.06), inset 0 1px 0 rgba(31,214,255,0.08)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Background grid */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'linear-gradient(rgba(31,214,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(31,214,255,0.3) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
      }} />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            {/* Pulsing AI Brain Icon */}
            <div className="relative">
              <motion.div
                animate={pulsing ? { scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] } : { scale: [1, 1.08, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: pulsing ? 0.6 : 2.5, repeat: pulsing ? 0 : Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-full"
                style={{ background: 'rgba(31,214,255,0.25)', filter: 'blur(8px)' }}
              />
              <div className="relative w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(31,214,255,0.1)', border: '1px solid rgba(31,214,255,0.3)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" />
                  <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z" />
                </svg>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">AI Qo'ng'iroq Interceptori</h3>
                <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
                  style={{ background: 'rgba(0,255,157,0.12)', color: '#00FF9D', border: '1px solid rgba(0,255,157,0.25)' }}>
                  FAOL
                </span>
              </div>
              <p className="text-xs mt-0.5" style={{ color: 'rgba(155,181,201,0.6)' }}>
                AI Yordamchi Hisoboti
              </p>
            </div>
          </div>

          {/* Counter badge */}
          <motion.div
            key={interceptedToday}
            initial={{ scale: 1.3, color: '#00FF9D' }}
            animate={{ scale: 1, color: '#1FD6FF' }}
            transition={{ duration: 0.4 }}
            className="text-right"
          >
            <div className="text-3xl font-black" style={{ color: '#1FD6FF', textShadow: '0 0 20px rgba(31,214,255,0.5)' }}>
              {interceptedToday}
            </div>
            <div className="text-xs" style={{ color: 'rgba(155,181,201,0.5)' }}>bugun bloklandi</div>
          </motion.div>
        </div>

        {/* Main message */}
        <div className="rounded-xl p-4 mb-4"
          style={{ background: 'rgba(31,214,255,0.05)', border: '1px solid rgba(31,214,255,0.1)' }}>
          <p className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.85)' }}>
            <span className="font-bold" style={{ color: '#1FD6FF' }}>{interceptedToday} ta bot qo'ng'irog'i</span>{' '}
            sizni bezovta qilmasdan ushlanib bloklandi.
          </p>
          <p className="text-xs mt-1" style={{ color: 'rgba(155,181,201,0.5)' }}>
            AI ovoz tahlili orqali deepfake va bot qo'ng'iroqlar avtomatik aniqlanadi
          </p>
        </div>

        {/* Recent blocks */}
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'rgba(155,181,201,0.4)' }}>
            So'nggi bloklangan qo'ng'iroqlar
          </p>
          <AnimatePresence>
            {recentBlocks.map((call) => (
              <motion.div
                key={call.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                className="flex items-center justify-between px-3 py-2 rounded-lg"
                style={{ background: 'rgba(255,77,94,0.06)', border: '1px solid rgba(255,77,94,0.12)' }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#FF4D5E' }} />
                  <span className="text-xs font-mono" style={{ color: 'rgba(255,255,255,0.7)' }}>{call.number}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs" style={{ color: 'rgba(255,77,94,0.8)' }}>{call.type}</span>
                  <span className="text-xs" style={{ color: 'rgba(155,181,201,0.4)' }}>{call.time}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
