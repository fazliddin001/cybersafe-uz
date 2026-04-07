'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type FreezeState = 'idle' | 'scanning' | 'done';

export default function EmergencyKillSwitch() {
  const [isOpen, setIsOpen] = useState(false);
  const [freezeState, setFreezeState] = useState<FreezeState>('idle');
  const [scanProgress, setScanProgress] = useState(0);

  // ESC close
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        setFreezeState('idle');
        setScanProgress(0);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen]);

  // Body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleFreeze = () => {
    if (freezeState !== 'idle') return;
    setFreezeState('scanning');
    setScanProgress(0);

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setFreezeState('done');
          return 100;
        }
        return prev + 4;
      });
    }, 120);
  };

  const handleClose = () => {
    setIsOpen(false);
    setFreezeState('idle');
    setScanProgress(0);
  };

  return (
    <>
      {/* Kill Switch Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="relative w-full rounded-2xl overflow-hidden py-5 px-6 flex items-center justify-center gap-4"
        style={{
          background: 'linear-gradient(135deg, rgba(20,4,8,0.98) 0%, rgba(12,3,6,0.99) 100%)',
          border: '2px solid rgba(255,77,94,0.45)',
          boxShadow: '0 0 40px rgba(255,77,94,0.2), 0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,77,94,0.1)',
        }}
        whileTap={{ scale: 0.97 }}
        whileHover={{
          boxShadow: '0 0 60px rgba(255,77,94,0.35), 0 8px 40px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,77,94,0.15)',
          borderColor: 'rgba(255,77,94,0.7)',
        }}
        aria-label="Shoshilinch yordam"
      >
        {/* Pulsing glow */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(255,77,94,0.08) 0%, transparent 70%)' }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Alert icon */}
        <motion.div
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FF4D5E" strokeWidth="2" strokeLinecap="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        </motion.div>

        <div className="text-left">
          <p className="font-black text-base tracking-wide" style={{ color: '#FF4D5E', textShadow: '0 0 20px rgba(255,77,94,0.6)' }}>
            SHOSHILINCH YORDAM
          </p>
          <p className="text-xs mt-0.5 font-semibold" style={{ color: 'rgba(255,77,94,0.7)' }}>
            KARTANI MUZLATISH
          </p>
        </div>
      </motion.button>

      {/* Emergency Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-[200]"
              style={{ background: 'rgba(20,3,6,0.92)', backdropFilter: 'blur(8px)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={handleClose}
              aria-hidden="true"
            />

            {/* Modal */}
            <motion.div
              className="fixed inset-0 z-[210] flex items-center justify-center px-4 py-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="relative w-full max-w-md rounded-2xl overflow-hidden"
                style={{
                  background: 'linear-gradient(180deg, rgba(18,4,8,0.99) 0%, rgba(10,3,6,0.99) 100%)',
                  border: '2px solid rgba(255,77,94,0.35)',
                  boxShadow: '0 0 80px rgba(255,77,94,0.2), 0 24px 60px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,77,94,0.12)',
                }}
                initial={{ scale: 0.88, y: 32, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.92, y: 16, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label="Shoshilinch yordam"
              >
                {/* Top glow line */}
                <div
                  className="absolute top-0 left-6 right-6 h-px pointer-events-none"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(255,77,94,0.6), transparent)' }}
                />

                {/* Header */}
                <div
                  className="flex items-center justify-between px-5 py-4"
                  style={{ borderBottom: '1px solid rgba(255,77,94,0.15)' }}
                >
                  <div className="flex items-center gap-3">
                    <motion.div
                      animate={{ scale: [1, 1.15, 1] }}
                      transition={{ duration: 1.4, repeat: Infinity }}
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FF4D5E" strokeWidth="2.2" strokeLinecap="round">
                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                        <line x1="12" y1="9" x2="12" y2="13" />
                        <line x1="12" y1="17" x2="12.01" y2="17" />
                      </svg>
                    </motion.div>
                    <h2 className="font-black text-base" style={{ color: '#FF4D5E', textShadow: '0 0 16px rgba(255,77,94,0.5)' }}>
                      Vahima qilmang. Biz yordam beramiz.
                    </h2>
                  </div>
                  <motion.button
                    onClick={handleClose}
                    className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'rgba(255,77,94,0.08)',
                      border: '1px solid rgba(255,77,94,0.2)',
                      color: '#FF4D5E',
                    }}
                    whileTap={{ scale: 0.88 }}
                    aria-label="Yopish"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </motion.button>
                </div>

                {/* Steps */}
                <div className="px-5 pt-4 space-y-3">
                  {[
                    { step: '1', text: "Qo'ng'iroqni DARHOL yakunlang!", color: '#FF4D5E', bg: 'rgba(255,77,94,0.08)', border: 'rgba(255,77,94,0.25)' },
                    { step: '2', text: "Hech qanday havolaga (linkka) kirmang va kodni aytmang.", color: '#FFB800', bg: 'rgba(255,184,0,0.06)', border: 'rgba(255,184,0,0.2)' },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-start gap-3 px-4 py-3 rounded-xl"
                      style={{ background: item.bg, border: `1px solid ${item.border}` }}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.08, type: 'spring', stiffness: 380, damping: 28 }}
                    >
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 font-black text-xs"
                        style={{ background: item.bg, border: `1px solid ${item.border}`, color: item.color }}
                      >
                        {item.step}
                      </div>
                      <p className="text-sm font-semibold leading-relaxed" style={{ color: item.color }}>{item.text}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Freeze action */}
                <div className="px-5 py-4">
                  <AnimatePresence mode="wait">
                    {freezeState === 'idle' && (
                      <motion.button
                        key="freeze-btn"
                        onClick={handleFreeze}
                        className="w-full py-3.5 rounded-xl font-bold text-sm"
                        style={{
                          background: 'rgba(255,77,94,0.12)',
                          border: '1px solid rgba(255,77,94,0.35)',
                          color: '#FF4D5E',
                          boxShadow: '0 0 24px rgba(255,77,94,0.15)',
                        }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        whileTap={{ scale: 0.97 }}
                        whileHover={{ boxShadow: '0 0 36px rgba(255,77,94,0.25)' }}
                      >
                        Barcha ulangan kartalarni vaqtincha bloklash (Simulyatsiya)
                      </motion.button>
                    )}

                    {freezeState === 'scanning' && (
                      <motion.div
                        key="scanning"
                        className="w-full py-4 rounded-xl flex flex-col items-center gap-3"
                        style={{
                          background: 'rgba(255,77,94,0.06)',
                          border: '1px solid rgba(255,77,94,0.2)',
                        }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <div className="flex items-center gap-2">
                          <motion.div
                            className="w-4 h-4 rounded-full border-2"
                            style={{ borderColor: '#FF4D5E', borderTopColor: 'transparent' }}
                            animate={{ rotate: 360 }}
                            transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                          />
                          <span className="text-sm font-semibold" style={{ color: '#FF4D5E' }}>Skanlanmoqda...</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,77,94,0.15)' }}>
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: 'linear-gradient(90deg, #FF4D5E, #FF8A94)', width: `${scanProgress}%` }}
                            transition={{ duration: 0.1 }}
                          />
                        </div>
                        <span className="text-xs font-mono" style={{ color: 'rgba(255,77,94,0.6)' }}>{scanProgress}%</span>
                      </motion.div>
                    )}

                    {freezeState === 'done' && (
                      <motion.div
                        key="done"
                        className="w-full py-4 px-4 rounded-xl flex flex-col items-center gap-2 text-center"
                        style={{
                          background: 'rgba(0,255,157,0.06)',
                          border: '1px solid rgba(0,255,157,0.25)',
                        }}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00FF9D" strokeWidth="2.2" strokeLinecap="round">
                          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                          <polyline points="22 4 12 14.01 9 11.01" />
                        </svg>
                        <p className="text-sm font-bold" style={{ color: '#00FF9D' }}>
                          Kartalar xavfsiz rejimga o&apos;tkazildi.
                        </p>
                        <p className="text-xs" style={{ color: '#4A6070' }}>
                          Endi rasmiy bank raqamiga qo&apos;ng&apos;iroq qiling.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
