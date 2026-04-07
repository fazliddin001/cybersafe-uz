'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { addThreat, clearAllData, getThreatStats } from '@/storage/IndexedDB';
import { sendSyncMessage } from '@/storage/multiTabSync';

// Only renders in development mode
const IS_DEV = process.env.NODE_ENV === 'development';

interface PresentationModeProps {
  children?: React.ReactNode;
}

const CITIES = ['Toshkent', 'Samarqand', 'Andijon', 'Buxoro', "Farg\'ona", 'Namangan', 'Qarshi'];
const THREAT_TYPES = ['Fake Bank Call', 'OTP Phishing', 'Deepfake Voice', 'SMS Phishing', 'Social Engineering'];

function randomPhone(): string {
  const mid = Math.floor(Math.random() * 90 + 10);
  const end = Math.floor(Math.random() * 9000 + 1000);
  return `+998 9${mid} *** ${end}`;
}

function PresentationPanel({ onClose }: { onClose: () => void }) {
  const [status, setStatus] = useState<string>('');
  const [stats, setStats] = useState<{ today: number; week: number; total: number } | null>(null);

  useEffect(() => {
    getThreatStats().then(setStats).catch(() => {});
  }, []);

  async function generateRandomThreat() {
    const city = CITIES[Math.floor(Math.random() * CITIES.length)];
    const type = THREAT_TYPES[Math.floor(Math.random() * THREAT_TYPES.length)];
    const phone = randomPhone();
    const id = await addThreat({
      phoneNumber: phone,
      type,
      location: city,
      status: 'active',
      timestamp: Date.now(),
    });
    sendSyncMessage('THREAT_REPORTED', { id, phone, type, city });
    setStatus(`✅ Tahdid qo'shildi: ${type} — ${city}`);
    const s = await getThreatStats();
    setStats(s);
  }

  async function simulatePanic() {
    for (let i = 0; i < 5; i++) {
      await generateRandomThreat();
      await new Promise((r) => setTimeout(r, 300));
    }
    setStatus('🚨 Panic scenario: 5 ta tahdid simulyatsiya qilindi!');
  }

  async function clearDemo() {
    await clearAllData();
    setStats({ today: 0, week: 0, total: 0 });
    setStatus('🗑️ Barcha demo ma\'lumotlar tozalandi.');
  }

  async function exportStats() {
    const s = await getThreatStats();
    const text = `CyberSafe-UZ Demo Stats\nBugun: ${s.today}\nHafta: ${s.week}\nJami: ${s.total}`;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cybersafe-demo-stats.txt';
    a.click();
    URL.revokeObjectURL(url);
    setStatus('📊 Statistika eksport qilindi.');
  }

  const btnStyle: React.CSSProperties = {
    background: 'rgba(31,214,255,0.08)',
    border: '1px solid rgba(31,214,255,0.25)',
    color: '#1FD6FF',
    borderRadius: 10,
    padding: '8px 14px',
    fontSize: 12,
    fontWeight: 600,
    cursor: 'pointer',
    width: '100%',
    textAlign: 'left',
    transition: 'background 0.2s',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 40, scale: 0.95 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 9999,
        width: 280,
        background: 'rgba(7, 17, 31, 0.97)',
        border: '1px solid rgba(31,214,255,0.3)',
        borderRadius: 16,
        boxShadow: '0 0 40px rgba(31,214,255,0.15), 0 24px 64px rgba(0,0,0,0.8)',
        backdropFilter: 'blur(20px)',
        padding: 16,
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div>
          <div style={{ color: '#FFC857', fontWeight: 700, fontSize: 13 }}>🎯 Presentation Mode</div>
          <div style={{ color: '#6E8399', fontSize: 10, marginTop: 2 }}>DEV ONLY — Press P to toggle</div>
        </div>
        <button
          onClick={onClose}
          style={{ background: 'none', border: 'none', color: '#6E8399', cursor: 'pointer', fontSize: 18 }}
        >
          ×
        </button>
      </div>

      {/* Stats */}
      {stats && (
        <div style={{
          background: 'rgba(0,255,157,0.05)',
          border: '1px solid rgba(0,255,157,0.15)',
          borderRadius: 8,
          padding: '8px 12px',
          marginBottom: 12,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 8,
        }}>
          {[['Bugun', stats.today], ['Hafta', stats.week], ['Jami', stats.total]].map(([label, val]) => (
            <div key={label as string} style={{ textAlign: 'center' }}>
              <div style={{ color: '#00FF9D', fontWeight: 700, fontSize: 16 }}>{val}</div>
              <div style={{ color: '#6E8399', fontSize: 9 }}>{label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Actions */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <button style={btnStyle} onClick={generateRandomThreat}>⚡ Tasodifiy Tahdid Yaratish</button>
        <button style={{ ...btnStyle, color: '#FF4D5E', borderColor: 'rgba(255,77,94,0.3)', background: 'rgba(255,77,94,0.06)' }} onClick={simulatePanic}>🚨 Panic Scenario (5 ta)</button>
        <button style={{ ...btnStyle, color: '#FFC857', borderColor: 'rgba(255,200,87,0.3)', background: 'rgba(255,200,87,0.06)' }} onClick={exportStats}>📊 Statistikani Eksport</button>
        <button style={{ ...btnStyle, color: '#9BB5C9', borderColor: 'rgba(155,181,201,0.2)', background: 'rgba(155,181,201,0.04)' }} onClick={clearDemo}>🗑️ Demo Ma&apos;lumotlarni Tozalash</button>
      </div>

      {/* Status */}
      {status && (
        <div style={{
          marginTop: 10,
          padding: '6px 10px',
          background: 'rgba(31,214,255,0.06)',
          borderRadius: 8,
          color: '#9BB5C9',
          fontSize: 11,
        }}>
          {status}
        </div>
      )}
    </motion.div>
  );
}

export function PresentationProvider({ children }: PresentationModeProps) {
  const [isVisible, setIsVisible] = useState(false);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'p' || e.key === 'P') {
      // Only toggle if not typing in an input
      const tag = (e.target as HTMLElement).tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      setIsVisible((v) => !v);
    }
  }, []);

  useEffect(() => {
    if (!IS_DEV) return;
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <>
      {children}
      {IS_DEV && (
        <AnimatePresence>
          {isVisible && <PresentationPanel onClose={() => setIsVisible(false)} />}
        </AnimatePresence>
      )}
    </>
  );
}

export default PresentationProvider;
