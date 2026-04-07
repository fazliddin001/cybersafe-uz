'use client';
import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavStore } from '@/store/useNavStore';

export default function SafetyVideoModal() {
  const { isSafetyVideoOpen, closeSafetyVideo } = useNavStore();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);

  // ESC key close
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSafetyVideoOpen) closeSafetyVideo();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isSafetyVideoOpen, closeSafetyVideo]);

  // Body scroll lock
  useEffect(() => {
    if (isSafetyVideoOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isSafetyVideoOpen]);

  const handleRestart = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  return (
    <AnimatePresence>
      {isSafetyVideoOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[200]"
            style={{ background: 'rgba(3,7,18,0.88)', backdropFilter: 'blur(8px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeSafetyVideo}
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
                background: 'linear-gradient(180deg, rgba(8,18,36,0.98) 0%, rgba(5,12,26,0.99) 100%)',
                border: '1px solid rgba(31,214,255,0.2)',
                boxShadow: '0 0 60px rgba(0,0,0,0.8), 0 0 40px rgba(31,214,255,0.08), inset 0 1px 0 rgba(31,214,255,0.1)',
              }}
              initial={{ scale: 0.9, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 16, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Xavfsizlik ko'rsatmasi"
            >
              {/* Top highlight */}
              <div
                className="absolute top-0 left-6 right-6 h-px pointer-events-none"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(31,214,255,0.5), rgba(0,255,157,0.3), rgba(31,214,255,0.5), transparent)' }}
              />

              {/* Header */}
              <div
                className="flex items-center justify-between px-5 py-4"
                style={{ borderBottom: '1px solid rgba(31,214,255,0.1)' }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'rgba(0,255,157,0.1)',
                      border: '1px solid rgba(0,255,157,0.25)',
                      boxShadow: '0 0 16px rgba(0,255,157,0.15)',
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00FF9D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="M9 12l2 2 4-4" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="font-bold text-sm leading-tight" style={{ color: '#E2EAF0' }}>
                      Xavfsizlik bo&apos;yicha qisqa ko&apos;rsatma
                    </h2>
                    <p className="text-xs mt-0.5" style={{ color: '#4A6070' }}>OTP va bank firibgarligi</p>
                  </div>
                </div>
                <motion.button
                  onClick={closeSafetyVideo}
                  className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: 'rgba(31,214,255,0.06)',
                    border: '1px solid rgba(31,214,255,0.12)',
                    color: '#6E8399',
                  }}
                  whileTap={{ scale: 0.88 }}
                  whileHover={{ background: 'rgba(31,214,255,0.12)', color: '#E2EAF0' }}
                  aria-label="Yopish"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </motion.button>
              </div>

              {/* Video area */}
              <div className="px-5 pt-4">
                <div
                  className="relative w-full rounded-xl overflow-hidden"
                  style={{
                    background: 'rgba(3,7,18,0.8)',
                    border: '1px solid rgba(31,214,255,0.12)',
                    aspectRatio: '16/9',
                  }}
                >
                  {!videoError ? (
                    <video
                      ref={videoRef}
                      className="w-full h-full object-cover"
                      playsInline
                      muted
                      loop
                      autoPlay
                      preload="none"
                      onError={() => setVideoError(true)}
                    >
                      <source src="/media/cybersafe_safety_otp.mp4" type="video/mp4" />
                      <source src="/media/cybersafe_safety_otp.webm" type="video/webm" />
                    </video>
                  ) : (
                    /* Graceful fallback when video file not present */
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                      <motion.div
                        animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(31,214,255,0.4)" strokeWidth="1.5" strokeLinecap="round">
                          <circle cx="12" cy="12" r="10" />
                          <polygon points="10 8 16 12 10 16 10 8" fill="rgba(31,214,255,0.3)" stroke="none" />
                        </svg>
                      </motion.div>
                      <p className="text-xs text-center px-4" style={{ color: '#4A6070' }}>
                        Video fayl yuklanmadi.<br />
                        <span style={{ color: '#2A3F52' }}>/media/cybersafe_safety_otp.mp4</span>
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Safety rules */}
              <div className="px-5 pt-4 pb-2">
                <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#1FD6FF', letterSpacing: '0.1em' }}>
                  Asosiy qoidalar
                </p>
                <div className="space-y-2.5">
                  {[
                    { icon: '🔒', text: 'OTP va SMS-kodlarni hech kimga aytmang.' },
                    { icon: '📵', text: "Bank nomidan shoshiltirishsa, darhol qo'ng'iroqni yakunlang." },
                    { icon: '📞', text: "Rasmiy raqamga o'zingiz qayta qo'ng'iroq qiling." },
                  ].map((rule, i) => (
                    <motion.div
                      key={i}
                      className="flex items-start gap-3 px-3 py-2.5 rounded-xl"
                      style={{
                        background: 'rgba(0,255,157,0.04)',
                        border: '1px solid rgba(0,255,157,0.1)',
                      }}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.08, type: 'spring', stiffness: 380, damping: 28 }}
                    >
                      <span className="text-base leading-none mt-0.5 flex-shrink-0">{rule.icon}</span>
                      <p className="text-xs leading-relaxed" style={{ color: '#9BB5C9' }}>{rule.text}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-3 px-5 py-4">
                {!videoError && (
                  <motion.button
                    onClick={handleRestart}
                    className="flex-1 py-2.5 rounded-xl text-sm font-semibold"
                    style={{
                      background: 'rgba(31,214,255,0.08)',
                      border: '1px solid rgba(31,214,255,0.2)',
                      color: '#1FD6FF',
                    }}
                    whileTap={{ scale: 0.96 }}
                    whileHover={{ background: 'rgba(31,214,255,0.14)' }}
                  >
                    Qayta ko&apos;rish
                  </motion.button>
                )}
                <motion.button
                  onClick={closeSafetyVideo}
                  className="flex-1 py-2.5 rounded-xl text-sm font-bold"
                  style={{
                    background: 'linear-gradient(135deg, rgba(0,255,157,0.18) 0%, rgba(31,214,255,0.12) 100%)',
                    border: '1px solid rgba(0,255,157,0.3)',
                    color: '#00FF9D',
                    boxShadow: '0 0 20px rgba(0,255,157,0.12)',
                  }}
                  whileTap={{ scale: 0.96 }}
                  whileHover={{ boxShadow: '0 0 28px rgba(0,255,157,0.2)' }}
                >
                  Tushundim ✓
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
