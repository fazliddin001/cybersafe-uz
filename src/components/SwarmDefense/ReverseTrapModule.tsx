'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TrapSession {
  duration: number;
  deviceId: string;
  dataCollected: string[];
}

export default function ReverseTrapModule() {
  const [isActive, setIsActive] = useState(false);
  const [trapSession, setTrapSession] = useState<TrapSession | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [showConfirm, setShowConfirm] = useState(false);

  const dataPoints = [
    "Qurilma identifikatori aniqlandi",
    "IP manzil kuzatilmoqda",
    "Ovoz naqshi tahlil qilinmoqda",
    "Joylashuv ma\'lumoti olinmoqda",
    "Tarmoq imzosi saqlandi",
  ];

  useEffect(() => {
    if (!isActive) { setElapsed(0); return; }
    const interval = setInterval(() => setElapsed(prev => prev + 1), 1000);
    return () => clearInterval(interval);
  }, [isActive]);

  const handleToggle = () => {
    if (isActive) {
      setIsActive(false);
      setTrapSession(null);
      setElapsed(0);
    } else {
      setShowConfirm(true);
    }
  };

  const handleConfirm = () => {
    setShowConfirm(false);
    setIsActive(true);
    setTrapSession({
      duration: 300,
      deviceId: `DEV-${Math.random().toString(36).slice(2, 10).toUpperCase()}`,
      dataCollected: [],
    });
  };

  const collectedCount = Math.min(Math.floor(elapsed / 60), dataPoints.length);
  const formatTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ boxShadow: isActive ? '0 0 40px rgba(255,77,94,0.12)' : '0 0 30px rgba(31,214,255,0.06)' }}
      transition={{ duration: 0.6 }}
      className="relative rounded-2xl p-6 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(3,7,18,0.97) 0%, rgba(20,5,10,0.95) 100%)',
        border: `1px solid ${isActive ? 'rgba(255,77,94,0.3)' : 'rgba(31,214,255,0.15)'}`,
        transition: 'border-color 0.4s ease',
      }}
    >
      {/* Active glow */}
      {isActive && (
        <motion.div
          className="absolute inset-0 rounded-2xl"
          animate={{ opacity: [0.03, 0.08, 0.03] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ background: 'radial-gradient(ellipse at center, rgba(255,77,94,0.15), transparent)' }}
        />
      )}

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: isActive ? 'rgba(255,77,94,0.12)' : 'rgba(31,214,255,0.08)',
                border: `1px solid ${isActive ? 'rgba(255,77,94,0.3)' : 'rgba(31,214,255,0.2)'}`,
                transition: 'all 0.4s ease',
              }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={isActive ? '#FF4D5E' : '#1FD6FF'} strokeWidth="1.5" strokeLinecap="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Faol Firibgar Ovchisi</h3>
              <p className="text-xs mt-0.5" style={{ color: 'rgba(155,181,201,0.5)' }}>
                Teskari tuzoq moduli
              </p>
            </div>
          </div>

          {/* Toggle */}
          <motion.button
            onClick={handleToggle}
            whileTap={{ scale: 0.95 }}
            className="relative w-14 h-7 rounded-full transition-all duration-300 flex-shrink-0"
            style={{
              background: isActive ? 'rgba(255,77,94,0.3)' : 'rgba(31,214,255,0.1)',
              border: `1px solid ${isActive ? 'rgba(255,77,94,0.5)' : 'rgba(31,214,255,0.25)'}`,
            }}
          >
            <motion.div
              animate={{ x: isActive ? 28 : 4 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="absolute top-1 w-5 h-5 rounded-full"
              style={{ background: isActive ? '#FF4D5E' : '#1FD6FF', boxShadow: `0 0 8px ${isActive ? '#FF4D5E' : '#1FD6FF'}` }}
            />
          </motion.button>
        </div>

        {/* Description */}
        <div className="rounded-xl p-4 mb-4"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.75)' }}>
            Faollashtirilganda, AI firibgar bilan{' '}
            <span className="font-bold" style={{ color: '#1FD6FF' }}>5 daqiqa</span>{' '}
            suhbatlashadi, vaqtini behuda sarflaydi va qurilma identifikatorini yig'adi — siz xavfsiz qolasiz.
          </p>
        </div>

        {/* Active session */}
        <AnimatePresence>
          {isActive && trapSession && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-4 rounded-xl p-4 overflow-hidden"
              style={{ background: 'rgba(255,77,94,0.06)', border: '1px solid rgba(255,77,94,0.2)' }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <motion.div
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="w-2 h-2 rounded-full"
                    style={{ background: '#FF4D5E' }}
                  />
                  <span className="text-xs font-semibold" style={{ color: '#FF4D5E' }}>TUZOQ FAOL</span>
                </div>
                <span className="text-sm font-mono font-bold" style={{ color: '#FF4D5E' }}>
                  {formatTime(elapsed)}
                </span>
              </div>
              <p className="text-xs mb-3" style={{ color: 'rgba(155,181,201,0.6)' }}>
                Qurilma ID: <span className="font-mono" style={{ color: '#FFC857' }}>{trapSession.deviceId}</span>
              </p>
              <div className="space-y-1.5">
                {dataPoints.slice(0, collectedCount).map((point, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2"
                  >
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#00FF9D" strokeWidth="2.5" strokeLinecap="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span className="text-xs" style={{ color: 'rgba(0,255,157,0.8)' }}>{point}</span>
                  </motion.div>
                ))}
                {collectedCount < dataPoints.length && (
                  <div className="flex items-center gap-2">
                    <motion.div
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ background: 'rgba(255,200,87,0.5)' }}
                    />
                    <span className="text-xs" style={{ color: 'rgba(255,200,87,0.6)' }}>
                      {dataPoints[collectedCount]} yig'ilmoqda...
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Status badge */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg"
          style={{
            background: isActive ? 'rgba(255,77,94,0.06)' : 'rgba(31,214,255,0.04)',
            border: `1px solid ${isActive ? 'rgba(255,77,94,0.15)' : 'rgba(31,214,255,0.1)'}`,
          }}>
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: isActive ? '#FF4D5E' : 'rgba(155,181,201,0.3)' }} />
          <span className="text-xs" style={{ color: isActive ? 'rgba(255,77,94,0.8)' : 'rgba(155,181,201,0.4)' }}>
            {isActive ? 'AI firibgar bilan suhbatlashmoqda — siz himoyalanmoqdasiz' : 'Tuzoq moduli o\'chirilgan'}
          </span>
        </div>
      </div>

      {/* Confirm modal */}
      <AnimatePresence>
        {showConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 rounded-2xl flex items-center justify-center p-6 z-20"
            style={{ background: 'rgba(3,7,18,0.92)', backdropFilter: 'blur(8px)' }}
          >
            <div className="text-center">
              <div className="text-3xl mb-3">🎯</div>
              <h4 className="text-sm font-bold text-white mb-2">Tuzoqni faollashtirish?</h4>
              <p className="text-xs mb-4" style={{ color: 'rgba(155,181,201,0.6)' }}>
                Keyingi firibgar qo'ng'iroqda AI avtomatik javob beradi va ma'lumot yig'adi.
              </p>
              <div className="flex gap-2 justify-center">
                <button onClick={() => setShowConfirm(false)}
                  className="px-4 py-2 rounded-lg text-xs font-medium"
                  style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(155,181,201,0.7)' }}>
                  Bekor qilish
                </button>
                <button onClick={handleConfirm}
                  className="px-4 py-2 rounded-lg text-xs font-semibold"
                  style={{ background: 'rgba(255,77,94,0.15)', color: '#FF4D5E', border: '1px solid rgba(255,77,94,0.3)' }}>
                  Faollashtirish
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
