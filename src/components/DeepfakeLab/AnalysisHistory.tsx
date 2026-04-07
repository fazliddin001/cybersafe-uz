'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { useDeepfakeStore } from '@/store/deepfake/useDeepfakeStore';

export default function AnalysisHistory() {
  const { recentAnalyses, clearHistory } = useDeepfakeStore();

  const formatTime = (ts: number) => {
    const d = new Date(ts);
    return d.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, rgba(8,18,36,0.95) 0%, rgba(5,12,26,0.97) 100%)',
        border: '1px solid rgba(31,214,255,0.12)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-4"
        style={{ borderBottom: '1px solid rgba(31,214,255,0.08)' }}
      >
        <div className="flex items-center gap-2.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <h3 className="font-bold text-sm" style={{ color: '#E2EAF0' }}>So&apos;nggi Tekshirishlar</h3>
        </div>
        {recentAnalyses.length > 0 && (
          <motion.button
            onClick={clearHistory}
            className="text-xs px-2.5 py-1 rounded-lg"
            style={{
              background: 'rgba(255,77,94,0.06)',
              border: '1px solid rgba(255,77,94,0.18)',
              color: '#FF4D5E',
            }}
            whileTap={{ scale: 0.92 }}
          >
            Tozalash
          </motion.button>
        )}
      </div>

      {recentAnalyses.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 gap-3">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="rgba(31,214,255,0.2)" strokeWidth="1.5" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <p className="text-sm" style={{ color: '#2A3F52' }}>Hozircha hech qanday tahlil yo&apos;q.</p>
        </div>
      ) : (
        <div className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
          {recentAnalyses.map((item, i) => {
            const isDeepfake = item.score > 85;
            const isHuman = item.score < 50;
            const color = isDeepfake ? '#FF4D5E' : isHuman ? '#00FF9D' : '#FFB800';
            const rowBg = isDeepfake ? 'rgba(255,77,94,0.04)' : 'transparent';

            return (
              <motion.div
                key={item.id}
                className="flex items-center gap-3 px-5 py-3"
                style={{ background: rowBg }}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04, type: 'spring', stiffness: 380, damping: 28 }}
              >
                {/* Score badge */}
                <div
                  className="w-12 h-8 rounded-lg flex items-center justify-center flex-shrink-0 font-mono font-bold text-xs"
                  style={{
                    background: `${color}12`,
                    border: `1px solid ${color}30`,
                    color,
                  }}
                >
                  {item.score}%
                </div>

                {/* File name */}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold truncate" style={{ color: '#9BB5C9' }}>{item.fileName}</p>
                  <p className="text-xs mt-0.5 truncate" style={{ color: `${color}99`, fontSize: '10px' }}>{item.verdict}</p>
                </div>

                {/* Time */}
                <span className="text-xs font-mono flex-shrink-0" style={{ color: '#2A3F52' }}>
                  {formatTime(item.timestamp)}
                </span>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
