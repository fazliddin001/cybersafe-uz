'use client';
import React, { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDeepfakeStore } from '@/store/deepfake/useDeepfakeStore';

export default function DeepfakeAnalyzer() {
  const { isAnalyzing, analysisResult, scanProgress, startAnalysis, clearResult } = useDeepfakeStore();
  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (file: File) => {
      setSelectedFile(file.name);
      startAnalysis(file.name);
    },
    [startAnalysis]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => setIsDragOver(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleReset = () => {
    clearResult();
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const isDeepfake = analysisResult && analysisResult.score > 85;
  const isHuman = analysisResult && analysisResult.score < 50;
  const resultColor = isDeepfake ? '#FF4D5E' : isHuman ? '#00FF9D' : '#FFB800';

  // Circumference for progress ring
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scanProgress / 100) * circumference;

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, rgba(8,18,36,0.95) 0%, rgba(5,12,26,0.97) 100%)',
        border: '1px solid rgba(31,214,255,0.16)',
        boxShadow: '0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(31,214,255,0.08)',
      }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-3 px-5 py-4"
        style={{ borderBottom: '1px solid rgba(31,214,255,0.1)' }}
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background: 'rgba(31,214,255,0.1)',
            border: '1px solid rgba(31,214,255,0.25)',
            boxShadow: '0 0 20px rgba(31,214,255,0.15)',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="1.8" strokeLinecap="round">
            <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
            <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
            <line x1="12" y1="19" x2="12" y2="23" />
            <line x1="8" y1="23" x2="16" y2="23" />
          </svg>
        </div>
        <div>
          <h3 className="font-bold text-base" style={{ color: '#E2EAF0' }}>Deepfake Laboratoriyasi</h3>
          <p className="text-xs mt-0.5" style={{ color: '#4A6070' }}>
            Shubhali ovoz yoki videoni yuklang — AI tekshirib beradi.{' '}
            <span style={{ color: '#2A3F52' }}>(Demo rejimida)</span>
          </p>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* Drop zone */}
        <AnimatePresence mode="wait">
          {!isAnalyzing && !analysisResult && (
            <motion.div
              key="dropzone"
              className="relative rounded-xl flex flex-col items-center justify-center gap-4 py-10 px-6 cursor-pointer"
              style={{
                border: `2px dashed ${isDragOver ? '#1FD6FF' : 'rgba(31,214,255,0.25)'}`,
                background: isDragOver ? 'rgba(31,214,255,0.06)' : 'rgba(31,214,255,0.02)',
                transition: 'all 0.2s ease',
              }}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              whileHover={{ borderColor: 'rgba(31,214,255,0.5)', background: 'rgba(31,214,255,0.04)' }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*,video/*"
                className="hidden"
                onChange={handleInputChange}
              />

              <motion.div
                animate={isDragOver ? { scale: 1.1 } : { scale: 1 }}
                transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              >
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(31,214,255,0.4)" strokeWidth="1.4" strokeLinecap="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              </motion.div>

              <div className="text-center">
                <p className="font-semibold text-sm" style={{ color: '#9BB5C9' }}>
                  Audio yoki video yuklang
                </p>
                <p className="text-xs mt-1" style={{ color: '#4A6070' }}>
                  Faylni bu yerga tashlang yoki bosing
                </p>
              </div>

              <div className="flex gap-3">
                {['Audio yuklash', 'Video yuklash'].map((label) => (
                  <div
                    key={label}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                    style={{
                      background: 'rgba(31,214,255,0.08)',
                      border: '1px solid rgba(31,214,255,0.2)',
                      color: '#1FD6FF',
                    }}
                  >
                    {label}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Scanning animation */}
          {isAnalyzing && (
            <motion.div
              key="scanning"
              className="flex flex-col items-center gap-5 py-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="relative w-32 h-32">
                {/* Background circle */}
                <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r={radius} fill="none" stroke="rgba(31,214,255,0.1)" strokeWidth="6" />
                  <motion.circle
                    cx="60"
                    cy="60"
                    r={radius}
                    fill="none"
                    stroke="#1FD6FF"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    style={{ filter: 'drop-shadow(0 0 8px rgba(31,214,255,0.6))' }}
                    transition={{ duration: 0.1 }}
                  />
                </svg>
                {/* Center content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-black text-2xl font-mono" style={{ color: '#1FD6FF' }}>{scanProgress}%</span>
                  <span className="text-xs" style={{ color: '#4A6070' }}>Skanlanmoqda</span>
                </div>
              </div>

              <div className="text-center">
                <p className="font-semibold text-sm" style={{ color: '#9BB5C9' }}>
                  {selectedFile && `"${selectedFile}"`}
                </p>
                <p className="text-xs mt-1" style={{ color: '#4A6070' }}>AI tahlil qilmoqda...</p>
              </div>
            </motion.div>
          )}

          {/* Results */}
          {analysisResult && !isAnalyzing && (
            <motion.div
              key="results"
              className="space-y-4"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            >
              {/* Score */}
              <div
                className="flex items-center gap-4 px-5 py-4 rounded-xl"
                style={{
                  background: `${resultColor}0D`,
                  border: `1px solid ${resultColor}35`,
                  boxShadow: `0 0 24px ${resultColor}12`,
                }}
              >
                <div className="text-center flex-shrink-0">
                  <p
                    className="font-black text-4xl font-mono leading-none"
                    style={{ color: resultColor, textShadow: `0 0 20px ${resultColor}` }}
                  >
                    {analysisResult.score.toFixed(1)}%
                  </p>
                  <p className="text-xs mt-1 font-semibold" style={{ color: `${resultColor}99` }}>AI ehtimoli</p>
                </div>
                <div className="flex-1">
                  <p className="font-black text-sm" style={{ color: resultColor }}>
                    {analysisResult.verdict}
                  </p>
                  {isDeepfake && (
                    <p className="text-xs mt-1 leading-relaxed" style={{ color: '#9BB5C9' }}>
                      DIQQAT: Bu ovozdagi {analysisResult.score.toFixed(1)}% signal sun&apos;iy intellekt tomonidan generatsiya qilingan!
                    </p>
                  )}
                  {isHuman && (
                    <p className="text-xs mt-1 leading-relaxed" style={{ color: '#9BB5C9' }}>
                      Bu ovoz haqiqiy inson ovoziga o&apos;xshaydi.
                    </p>
                  )}
                  {!isDeepfake && !isHuman && (
                    <p className="text-xs mt-1 leading-relaxed" style={{ color: '#9BB5C9' }}>
                      Natija noaniq. Qo&apos;shimcha tekshiruv tavsiya etiladi.
                    </p>
                  )}
                </div>
              </div>

              {/* Confidence bar */}
              <div>
                <div className="flex justify-between mb-1.5">
                  <span className="text-xs font-semibold" style={{ color: '#6E8399' }}>Ishonch darajasi</span>
                  <span className="text-xs font-mono font-bold" style={{ color: resultColor }}>{analysisResult.confidence}%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${resultColor}99, ${resultColor})` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${analysisResult.confidence}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                  />
                </div>
              </div>

              {isDeepfake && (
                <div
                  className="px-4 py-3 rounded-xl"
                  style={{ background: 'rgba(255,77,94,0.06)', border: '1px solid rgba(255,77,94,0.2)' }}
                >
                  <p className="text-xs font-bold" style={{ color: '#FF4D5E' }}>
                    ⚠️ Bu odam emasligi aniqlandi. Hech qanday ma&apos;lumot bermang!
                  </p>
                </div>
              )}

              <motion.button
                onClick={handleReset}
                className="w-full py-2.5 rounded-xl text-sm font-semibold"
                style={{
                  background: 'rgba(31,214,255,0.06)',
                  border: '1px solid rgba(31,214,255,0.18)',
                  color: '#1FD6FF',
                }}
                whileTap={{ scale: 0.97 }}
                whileHover={{ background: 'rgba(31,214,255,0.1)' }}
              >
                Yangi fayl tekshirish
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
