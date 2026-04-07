'use client';
import React, { useState } from 'react';

interface Session {
  id: string;
  device: string;
  os: string;
  location: string;
  ip: string;
  lastActive: string;
  isCurrent: boolean;
  trusted: boolean;
  risk: 'low' | 'medium' | 'high';
}

const initialSessions: Session[] = [
  { id: '1', device: 'Chrome / Windows 11', os: 'Windows', location: 'Toshkent, UZ', ip: '195.158.xx.xx', lastActive: 'Hozir faol', isCurrent: true, trusted: true, risk: 'low' },
  { id: '2', device: 'Safari / iPhone 15', os: 'iOS', location: 'Toshkent, UZ', ip: '195.158.xx.xx', lastActive: '2 soat oldin', isCurrent: false, trusted: true, risk: 'low' },
  { id: '3', device: 'Firefox / Ubuntu', os: 'Linux', location: 'Noma\'lum joylashuv', ip: '91.108.xx.xx', lastActive: '1 kun oldin', isCurrent: false, trusted: false, risk: 'high' },
];

const deviceIcon = (os: string) => {
  if (os === 'iOS' || os === 'Android') return '📱';
  if (os === 'Windows') return '🖥️';
  if (os === 'Linux') return '🐧';
  return '💻';
};

interface ActiveSessionsProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ActiveSessions({ isOpen, onClose }: ActiveSessionsProps) {
  const [sessions, setSessions] = useState<Session[]>(initialSessions);

  const terminateSession = (id: string) => {
    setSessions(prev => prev.filter(s => s.id !== id));
  };

  const terminateAll = () => {
    setSessions(prev => prev.filter(s => s.isCurrent));
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ background: 'rgba(3, 7, 18, 0.85)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl overflow-hidden flex flex-col"
        style={{
          background: 'rgba(7, 17, 31, 0.98)',
          border: '1px solid rgba(31, 214, 255, 0.2)',
          boxShadow: '0 0 80px rgba(31, 214, 255, 0.12), 0 30px 60px rgba(0,0,0,0.5)',
          maxHeight: '90vh',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b flex-shrink-0" style={{ borderColor: 'rgba(31, 214, 255, 0.1)' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(31, 214, 255, 0.1)', border: '1px solid rgba(31, 214, 255, 0.2)' }}>
              <span className="text-xl">🖥️</span>
            </div>
            <div>
              <h2 className="font-bold text-base" style={{ color: '#E2EAF0' }}>Faol Sessiyalar</h2>
              <p className="text-xs" style={{ color: '#6E8399' }}>{sessions.length} ta faol sessiya</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={terminateAll}
              className="text-xs px-3 py-1.5 rounded-lg font-medium transition-all"
              style={{ background: 'rgba(255, 77, 94, 0.1)', color: '#FF4D5E', border: '1px solid rgba(255,77,94,0.2)' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255, 77, 94, 0.2)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255, 77, 94, 0.1)'; }}>
              Barchasini yopish
            </button>
            <button onClick={onClose} className="p-2 rounded-xl transition-colors" style={{ color: '#6E8399' }}
              onMouseEnter={e => { e.currentTarget.style.color = '#E2EAF0'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = '#6E8399'; e.currentTarget.style.background = 'transparent'; }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
            </button>
          </div>
        </div>

        {/* Warning for suspicious session */}
        {sessions.some(s => s.risk === 'high') && (
          <div className="mx-4 mt-4 p-3 rounded-xl flex items-start gap-2.5" style={{ background: 'rgba(255, 77, 94, 0.08)', border: '1px solid rgba(255, 77, 94, 0.2)' }}>
            <span className="text-base flex-shrink-0">⚠️</span>
            <div>
              <div className="text-sm font-semibold" style={{ color: '#FF4D5E' }}>Shubhali sessiya aniqlandi</div>
              <p className="text-xs mt-0.5" style={{ color: '#9BB5C9' }}>Noma'lum joylashuvdan kirish qayd etildi. Darhol tekshiring.</p>
            </div>
          </div>
        )}

        {/* Sessions List */}
        <div className="p-4 space-y-3 overflow-y-auto flex-1">
          {sessions.map(session => (
            <div key={session.id} className="p-4 rounded-xl" style={{
              background: session.risk === 'high' ? 'rgba(255, 77, 94, 0.05)' : 'rgba(255,255,255,0.02)',
              border: `1px solid ${session.risk === 'high' ? 'rgba(255, 77, 94, 0.2)' : 'rgba(31, 214, 255, 0.08)'}`,
            }}>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-xl"
                  style={{ background: session.isCurrent ? 'rgba(0,255,157,0.1)' : 'rgba(31,214,255,0.08)' }}>
                  {deviceIcon(session.os)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold" style={{ color: '#E2EAF0' }}>{session.device}</span>
                    {session.isCurrent && (
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(0,255,157,0.1)', color: '#00FF9D' }}>Joriy</span>
                    )}
                    {session.trusted && (
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(31,214,255,0.1)', color: '#1FD6FF' }}>Ishonchli</span>
                    )}
                    {session.risk === 'high' && (
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(255,77,94,0.15)', color: '#FF4D5E' }}>Shubhali</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-1 flex-wrap">
                    <span className="text-xs" style={{ color: '#6E8399' }}>📍 {session.location}</span>
                    <span className="text-xs" style={{ color: '#6E8399' }}>🌐 {session.ip}</span>
                    <span className="text-xs" style={{ color: '#6E8399' }}>🕐 {session.lastActive}</span>
                  </div>
                </div>
                {!session.isCurrent && (
                  <button
                    onClick={() => terminateSession(session.id)}
                    className="text-xs px-2.5 py-1 rounded-lg flex-shrink-0 transition-all"
                    style={{ background: 'rgba(255, 77, 94, 0.1)', color: '#FF4D5E', border: '1px solid rgba(255,77,94,0.15)' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255, 77, 94, 0.2)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255, 77, 94, 0.1)'; }}>
                    Yopish
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div className="px-6 py-3 border-t" style={{ borderColor: 'rgba(31, 214, 255, 0.06)' }}>
          <p className="text-xs" style={{ color: '#4A6070' }}>
            🔒 Sessiyalar TLS 1.3 orqali himoyalangan. Noma'lum sessiyalarni darhol yoping.
          </p>
        </div>
      </div>
    </div>
  );
}
