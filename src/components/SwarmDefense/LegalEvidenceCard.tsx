'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGlobalDefenseStore } from '@/store/useGlobalDefenseStore';

export default function LegalEvidenceCard() {
  const { generateLegalReceipt, threatsNeutralized } = useGlobalDefenseStore();
  const [receipt, setReceipt] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    setScanning(true);
    setGenerated(false);
    setTimeout(() => {
      const hash = generateLegalReceipt({
        id: `threat-${Date.now()}`,
        type: 'voice-scam',
        metadata: { source: 'AI-analysis', confidence: 0.985 },
        timestamp: Date.now(),
      });
      setReceipt(hash);
      setScanning(false);
      setGenerated(true);
    }, 2200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ boxShadow: '0 0 40px rgba(255,200,87,0.1)' }}
      transition={{ duration: 0.6 }}
      className="relative rounded-2xl p-6 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(3,7,18,0.97) 0%, rgba(20,15,5,0.95) 100%)',
        border: '1px solid rgba(255,200,87,0.2)',
        boxShadow: '0 0 30px rgba(255,200,87,0.05)',
      }}
    >
      {/* Gold corner accent */}
      <div className="absolute top-0 right-0 w-24 h-24 opacity-10"
        style={{ background: 'radial-gradient(circle at top right, #FFC857, transparent)' }} />
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start gap-3 mb-5">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(255,200,87,0.1)', border: '1px solid rgba(255,200,87,0.25)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFC857" strokeWidth="1.5" strokeLinecap="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
          </div>
          <div>
            <h3 className="text-base font-bold" style={{ color: '#FFC857' }}>Raqamli Dalil Markazi</h3>
            <p className="text-xs mt-0.5" style={{ color: 'rgba(155,181,201,0.5)' }}>
              Huquqiy himoya uchun kriptografik dalillar
            </p>
          </div>
          <div className="ml-auto flex-shrink-0">
            <span className="text-xs px-2 py-1 rounded-full font-semibold"
              style={{ background: 'rgba(255,200,87,0.1)', color: '#FFC857', border: '1px solid rgba(255,200,87,0.2)' }}>
              ⚖️ Sudda Dalil
            </span>
          </div>
        </div>

        {/* Voice DNA Scanner */}
        <div className="rounded-xl p-4 mb-4"
          style={{ background: 'rgba(255,200,87,0.04)', border: '1px solid rgba(255,200,87,0.1)' }}>
          <div className="flex items-center gap-2 mb-3">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFC857" strokeWidth="2" strokeLinecap="round">
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              <line x1="12" y1="19" x2="12" y2="23" />
              <line x1="8" y1="23" x2="16" y2="23" />
            </svg>
            <span className="text-xs font-semibold" style={{ color: '#FFC857' }}>Ovoz DNA Tahlili</span>
            <motion.span
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="ml-auto text-xs"
              style={{ color: '#00FF9D' }}
            >
              ● Skanerlash faol
            </motion.span>
          </div>
          <p className="text-xs" style={{ color: 'rgba(155,181,201,0.6)' }}>
            Firibgarning noyob ovoz naqshi raqamli izga aylantirildi. Telefon raqamini o'zgartirsalar ham, ovoz DNAsi ularni fosh qiladi.
          </p>
          {/* Waveform visual */}
          <div className="flex items-center gap-0.5 mt-3 h-8">
            {Array.from({ length: 40 })?.map((_, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-sm"
                style={{ background: 'rgba(255,200,87,0.4)' }}
                animate={{ height: [`${Math.random() * 60 + 20}%`, `${Math.random() * 60 + 20}%`] }}
                transition={{ duration: 0.8 + Math.random() * 0.4, repeat: Infinity, repeatType: 'reverse' }}
              />
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="rounded-lg p-3 text-center"
            style={{ background: 'rgba(255,200,87,0.05)', border: '1px solid rgba(255,200,87,0.1)' }}>
            <div className="text-xl font-black" style={{ color: '#FFC857' }}>{threatsNeutralized?.toLocaleString()}</div>
            <div className="text-xs mt-0.5" style={{ color: 'rgba(155,181,201,0.5)' }}>Jami zararsizlantirildi</div>
          </div>
          <div className="rounded-lg p-3 text-center"
            style={{ background: 'rgba(255,200,87,0.05)', border: '1px solid rgba(255,200,87,0.1)' }}>
            <div className="text-xl font-black" style={{ color: '#FFC857' }}>98.5%</div>
            <div className="text-xs mt-0.5" style={{ color: 'rgba(155,181,201,0.5)' }}>Aniqlik darajasi</div>
          </div>
        </div>

        {/* Generate Receipt Button */}
        <motion.button
          onClick={handleGenerate}
          disabled={scanning}
          whileHover={{ scale: scanning ? 1 : 1.02 }}
          whileTap={{ scale: scanning ? 1 : 0.98 }}
          className="w-full py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2"
          style={{
            background: scanning ? 'rgba(255,200,87,0.08)' : 'rgba(255,200,87,0.12)',
            border: '1px solid rgba(255,200,87,0.3)',
            color: '#FFC857',
            cursor: scanning ? 'not-allowed' : 'pointer',
          }}
        >
          {scanning ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-4 h-4 rounded-full border-2"
                style={{ borderColor: 'rgba(255,200,87,0.3)', borderTopColor: '#FFC857' }}
              />
              Kriptografik hash yaratilmoqda...
            </>
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Raqamli Dalil Kvitansiyasi Yaratish
            </>
          )}
        </motion.button>

        {/* Receipt output */}
        <AnimatePresence>
          {generated && receipt && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-3 rounded-xl p-3 overflow-hidden"
              style={{ background: 'rgba(0,255,157,0.05)', border: '1px solid rgba(0,255,157,0.15)' }}
            >
              <div className="flex items-center gap-2 mb-2">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#00FF9D" strokeWidth="2" strokeLinecap="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                <span className="text-xs font-semibold" style={{ color: '#00FF9D' }}>Kvitansiya muvaffaqiyatli yaratildi</span>
              </div>
              <p className="text-xs font-mono break-all" style={{ color: 'rgba(255,200,87,0.7)' }}>{receipt}</p>
              <p className="text-xs mt-2" style={{ color: 'rgba(155,181,201,0.4)' }}>
                Bu hash sudda elektron dalil sifatida ishlatilishi mumkin.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
