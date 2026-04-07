'use client';
import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type AnalysisState = 'idle' | 'scanning' | 'done';

interface AnalysisResult {
  score: number;
  verdict: string;
  verdictColor: string;
  details: { label: string; value: string; flag: boolean }[];
}

function generateResult(): AnalysisResult {
  const score = parseFloat((Math.random() * 40 + 58).toFixed(1));
  const isDeepfake = score > 70;
  return {
    score,
    verdict: isDeepfake ? 'AI Tomonidan Yaratilgan' : 'Shubhali Kontent',
    verdictColor: isDeepfake ? '#FF4D5E' : '#FFB800',
    details: [
      { label: 'Ovoz naqshi tahlili', value: `${(score * 0.98).toFixed(1)}% anomaliya`, flag: score > 65 },
      { label: 'Yuz harakati koherentligi', value: `${(100 - score * 0.3).toFixed(1)}% mos`, flag: score > 75 },
      { label: 'Metadata tekshiruvi', value: isDeepfake ? 'Manipulyatsiya aniqlandi' : 'Qisman o\'zgartirilgan', flag: true },
      { label: 'Neyron tarmoq imzosi', value: isDeepfake ? 'GAN modeli aniqlandi' : 'Diffusion model izlari', flag: isDeepfake },
      { label: 'Temporal izchillik', value: `${(score * 0.95).toFixed(1)}% nomuvofiqlik`, flag: score > 60 },
    ],
  };
}

export default function DeepfakeLab() {
  const [analysisState, setAnalysisState] = useState<AnalysisState>('idle');
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [scanProgress, setScanProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const startAnalysis = useCallback((name: string) => {
    setFileName(name);
    setAnalysisState('scanning');
    setScanProgress(0);
    setResult(null);

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 8 + 3;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => {
          setResult(generateResult());
          setAnalysisState('done');
        }, 400);
      }
      setScanProgress(Math.min(progress, 100));
    }, 180);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) startAnalysis(file.name);
  }, [startAnalysis]);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) startAnalysis(file.name);
  }, [startAnalysis]);

  const handleReset = () => {
    setAnalysisState('idle');
    setFileName(null);
    setResult(null);
    setScanProgress(0);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'rgba(31,214,255,0.1)', border: '1px solid rgba(31,214,255,0.25)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="1.5" strokeLinecap="round">
              <path d="M15 10l4.553-2.069A1 1 0 0 1 21 8.87v6.26a1 1 0 0 1-1.447.894L15 14M3 8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8z" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Deepfake Laboratoriyasi</h1>
            <p className="text-sm" style={{ color: 'rgba(155,181,201,0.6)' }}>
              Ovoz va Video Analizi — AI tomonidan yaratilgan kontentni aniqlash
            </p>
          </div>
        </div>
      </div>

      {/* Main Lab Card */}
      <div className="rounded-2xl overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(3,7,18,0.98) 0%, rgba(5,15,35,0.95) 100%)',
          border: '1px solid rgba(31,214,255,0.15)',
          boxShadow: '0 0 60px rgba(31,214,255,0.04)',
        }}>

        {/* Drop Zone */}
        <AnimatePresence mode="wait">
          {analysisState === 'idle' && (
            <motion.div
              key="dropzone"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-8"
            >
              <motion.div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                animate={isDragging ? { scale: 1.02 } : { scale: 1 }}
                className="relative rounded-2xl cursor-pointer flex flex-col items-center justify-center py-16 px-8 text-center overflow-hidden transition-all"
                style={{
                  border: `2px dashed ${isDragging ? '#1FD6FF' : 'rgba(31,214,255,0.25)'}`,
                  background: isDragging ? 'rgba(31,214,255,0.06)' : 'rgba(31,214,255,0.02)',
                  minHeight: '280px',
                }}
              >
                {/* Background grid */}
                <div className="absolute inset-0 opacity-5" style={{
                  backgroundImage: 'linear-gradient(rgba(31,214,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(31,214,255,0.5) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }} />

                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10 mb-5"
                >
                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto"
                    style={{ background: 'rgba(31,214,255,0.08)', border: '1px solid rgba(31,214,255,0.2)' }}>
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="1.2" strokeLinecap="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                  </div>
                </motion.div>

                <h3 className="relative z-10 text-lg font-bold text-white mb-2">
                  Fayl yuklang yoki bu yerga tashlang
                </h3>
                <p className="relative z-10 text-sm mb-4" style={{ color: 'rgba(155,181,201,0.55)' }}>
                  Audio yoki video faylni tahlil qilish uchun yuklang
                </p>
                <div className="relative z-10 flex gap-2 flex-wrap justify-center">
                  {['MP4', 'MOV', 'AVI', 'MP3', 'WAV', 'OGG'].map(fmt => (
                    <span key={fmt} className="text-xs px-2 py-1 rounded-md font-mono"
                      style={{ background: 'rgba(31,214,255,0.08)', color: 'rgba(31,214,255,0.6)', border: '1px solid rgba(31,214,255,0.15)' }}>
                      {fmt}
                    </span>
                  ))}
                </div>
                <input ref={fileInputRef} type="file" accept="video/*,audio/*" className="hidden" onChange={handleFileChange} />
              </motion.div>
            </motion.div>
          )}

          {/* Scanning State */}
          {analysisState === 'scanning' && (
            <motion.div
              key="scanning"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-8"
            >
              <div className="text-center mb-6">
                <p className="text-sm font-medium text-white mb-1">Tahlil qilinmoqda:</p>
                <p className="text-xs font-mono" style={{ color: '#1FD6FF' }}>{fileName}</p>
              </div>

              {/* Scanner animation */}
              <div className="relative rounded-xl overflow-hidden mb-6"
                style={{
                  height: '200px',
                  background: 'rgba(0,0,0,0.4)',
                  border: '1px solid rgba(31,214,255,0.15)',
                }}>
                {/* Waveform bars */}
                <div className="absolute inset-0 flex items-center gap-0.5 px-4">
                  {Array.from({ length: 60 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 rounded-sm"
                      style={{ background: 'rgba(31,214,255,0.25)' }}
                      animate={{ height: [`${Math.random() * 60 + 10}%`, `${Math.random() * 60 + 10}%`] }}
                      transition={{ duration: 0.4 + Math.random() * 0.3, repeat: Infinity, repeatType: 'reverse' }}
                    />
                  ))}
                </div>
                {/* Scanner line */}
                <motion.div
                  className="absolute top-0 bottom-0 w-0.5"
                  style={{ background: 'linear-gradient(to bottom, transparent, #1FD6FF, #00FF9D, #1FD6FF, transparent)', boxShadow: '0 0 12px #1FD6FF' }}
                  animate={{ left: ['0%', '100%', '0%'] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
                />
                {/* Scan overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <motion.div
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="text-xs font-semibold mb-1"
                      style={{ color: '#1FD6FF' }}
                    >
                      SKANERLASH JARAYONI
                    </motion.div>
                    <div className="text-2xl font-black" style={{ color: '#00FF9D', textShadow: '0 0 20px rgba(0,255,157,0.5)' }}>
                      {Math.round(scanProgress)}%
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress bar */}
              <div className="rounded-full overflow-hidden h-1.5 mb-4"
                style={{ background: 'rgba(31,214,255,0.1)' }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg, #1FD6FF, #00FF9D)', width: `${scanProgress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                {['Ovoz tahlili', 'Neyron imzo', 'Metadata'].map((step, i) => (
                  <div key={step} className="rounded-lg p-2"
                    style={{ background: scanProgress > (i + 1) * 30 ? 'rgba(0,255,157,0.06)' : 'rgba(255,255,255,0.02)', border: `1px solid ${scanProgress > (i + 1) * 30 ? 'rgba(0,255,157,0.2)' : 'rgba(255,255,255,0.05)'}` }}>
                    <div className="text-xs" style={{ color: scanProgress > (i + 1) * 30 ? '#00FF9D' : 'rgba(155,181,201,0.4)' }}>
                      {scanProgress > (i + 1) * 30 ? '✓' : '...'} {step}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Results State */}
          {analysisState === 'done' && result && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="p-8"
            >
              {/* Score display */}
              <div className="text-center mb-6">
                <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'rgba(155,181,201,0.4)' }}>
                  Deepfake Ehtimollik Balli
                </p>
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="text-7xl font-black mb-2"
                  style={{ color: result.verdictColor, textShadow: `0 0 40px ${result.verdictColor}60` }}
                >
                  {result.score}%
                </motion.div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
                  style={{ background: `${result.verdictColor}15`, border: `1px solid ${result.verdictColor}40` }}>
                  <div className="w-2 h-2 rounded-full" style={{ background: result.verdictColor }} />
                  <span className="text-sm font-bold" style={{ color: result.verdictColor }}>{result.verdict}</span>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-2 mb-6">
                {result.details.map((detail, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center justify-between px-4 py-2.5 rounded-xl"
                    style={{
                      background: detail.flag ? `${result.verdictColor}08` : 'rgba(255,255,255,0.02)',
                      border: `1px solid ${detail.flag ? `${result.verdictColor}20` : 'rgba(255,255,255,0.05)'}`,
                    }}
                  >
                    <span className="text-xs" style={{ color: 'rgba(155,181,201,0.7)' }}>{detail.label}</span>
                    <span className="text-xs font-semibold" style={{ color: detail.flag ? result.verdictColor : '#00FF9D' }}>
                      {detail.value}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Warning */}
              <div className="rounded-xl p-4 mb-5"
                style={{ background: 'rgba(255,200,87,0.06)', border: '1px solid rgba(255,200,87,0.15)' }}>
                <p className="text-xs" style={{ color: 'rgba(255,200,87,0.8)' }}>
                  ⚠️ Bu natija simulyatsiya maqsadida ko'rsatilgan. Haqiqiy tahlil uchun sertifikatlangan ekspertga murojaat qiling.
                </p>
              </div>

              <button onClick={handleReset}
                className="w-full py-3 rounded-xl text-sm font-semibold transition-all"
                style={{ background: 'rgba(31,214,255,0.08)', border: '1px solid rgba(31,214,255,0.2)', color: '#1FD6FF' }}>
                Yangi fayl tahlil qilish
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Info cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: '🎙️', title: 'Ovoz Tahlili', desc: 'Neyron tarmoq yordamida ovoz naqshlarini tekshiradi' },
          { icon: '🎬', title: 'Video Tahlili', desc: 'Yuz harakati va temporal izchillikni baholaydi' },
          { icon: '🔬', title: 'Metadata Skaneri', desc: 'Fayl metadata va manipulyatsiya izlarini aniqlaydi' },
        ].map((card) => (
          <div key={card.title} className="rounded-xl p-4"
            style={{ background: 'rgba(31,214,255,0.03)', border: '1px solid rgba(31,214,255,0.08)' }}>
            <div className="text-2xl mb-2">{card.icon}</div>
            <h4 className="text-sm font-semibold text-white mb-1">{card.title}</h4>
            <p className="text-xs" style={{ color: 'rgba(155,181,201,0.5)' }}>{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
