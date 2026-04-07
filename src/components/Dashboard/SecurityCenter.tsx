'use client';
import React, { useState } from 'react';

interface SecurityCenterProps {
  isOpen: boolean;
  onClose: () => void;
}

const checks = [
  { label: 'Telefon tasdiqlanган', status: true, impact: '+15', desc: 'Raqamingiz OTP orqali tasdiqlangan' },
  { label: 'Blok ro\'yxati faol', status: true, impact: '+20', desc: '12 ta raqam bloklangan' },
  { label: 'Shubhali tarix', status: false, impact: '-8', desc: '3 ta shubhali qo\'ng\'iroq qayd etilgan' },
  { label: 'Anti-bot himoya', status: true, impact: '+18', desc: 'Xavfsizlik tekshiruvi yoqilgan' },
  { label: 'Sessiya himoyasi', status: false, impact: '-12', desc: 'Faol sessiyalar nazorat qilinmayapti' },
  { label: 'Qurilma ishonchi', status: false, impact: '-5', desc: 'Ishonchli qurilma belgilanmagan' },
];

const recommendations = [
  { priority: 'yuqori', text: 'Faol sessiyalarni ko\'rib chiqing va noma\'lumlarini yoping', icon: '🔴' },
  { priority: 'o\'rta', text: 'Ishonchli qurilmani belgilang', icon: '🟡' },
  { priority: 'past', text: 'Shubhali qo\'ng\'iroqlar tarixini ko\'rib chiqing', icon: '🟢' },
];

export default function SecurityCenter({ isOpen, onClose }: SecurityCenterProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'checks' | 'recommendations'>('overview');
  const score = 78;
  const scoreColor = score >= 80 ? '#00FF9D' : score >= 60 ? '#FFB800' : '#FF4D5E';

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
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(0, 255, 157, 0.1)', border: '1px solid rgba(0, 255, 157, 0.2)' }}>
              <span className="text-xl">🛡</span>
            </div>
            <div>
              <h2 className="font-bold text-base" style={{ color: '#E2EAF0' }}>Xavfsizlik Markazi</h2>
              <p className="text-xs" style={{ color: '#6E8399' }}>Himoya holati va tavsiyalar</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl transition-colors" style={{ color: '#6E8399' }}
            onMouseEnter={e => { e.currentTarget.style.color = '#E2EAF0'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = '#6E8399'; e.currentTarget.style.background = 'transparent'; }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Score Hero */}
        <div className="px-6 py-5 flex items-center gap-6 border-b flex-shrink-0" style={{ borderColor: 'rgba(31, 214, 255, 0.06)', background: 'rgba(0,0,0,0.2)' }}>
          <div className="relative w-24 h-24 flex-shrink-0">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(31,214,255,0.1)" strokeWidth="8" />
              <circle cx="50" cy="50" r="40" fill="none" stroke={scoreColor} strokeWidth="8"
                strokeDasharray={`${2 * Math.PI * 40 * score / 100} ${2 * Math.PI * 40}`}
                strokeLinecap="round" style={{ filter: `drop-shadow(0 0 6px ${scoreColor})` }} />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-black font-mono" style={{ color: scoreColor }}>{score}</span>
              <span className="text-xs" style={{ color: '#6E8399' }}>/100</span>
            </div>
          </div>
          <div>
            <div className="text-sm font-semibold mb-1" style={{ color: '#E2EAF0' }}>
              {score >= 80 ? 'Yaxshi himoyalangan' : score >= 60 ? "O'rtacha xavfsizlik" : 'Xavf darajasi yuqori'}
            </div>
            <p className="text-xs leading-relaxed" style={{ color: '#6E8399' }}>
              Xavfsizlik ballingiz {score >= 80 ? 'yaxshi' : 'yaxshilanishi mumkin'}. Quyidagi tavsiyalarga amal qiling.
            </p>
            <div className="flex items-center gap-1.5 mt-2">
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#00FF9D' }} />
              <span className="text-xs font-medium" style={{ color: '#00FF9D' }}>Himoya faol</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b flex-shrink-0" style={{ borderColor: 'rgba(31, 214, 255, 0.06)' }}>
          {(['overview', 'checks', 'recommendations'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className="flex-1 py-3 text-xs font-semibold transition-all"
              style={{
                color: activeTab === tab ? '#1FD6FF' : '#6E8399',
                borderBottom: activeTab === tab ? '2px solid #1FD6FF' : '2px solid transparent',
                background: activeTab === tab ? 'rgba(31, 214, 255, 0.04)' : 'transparent',
              }}>
              {tab === 'overview' ? 'Umumiy' : tab === 'checks' ? 'Tekshiruvlar' : 'Tavsiyalar'}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="overflow-y-auto flex-1">
          {activeTab === 'overview' && (
            <div className="p-5 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Bloklangan raqamlar', value: '12', color: '#1FD6FF' },
                  { label: 'Tahdidlar aniqlandi', value: '3', color: '#FF4D5E' },
                  { label: 'Faol sessiyalar', value: '2', color: '#FFB800' },
                  { label: 'Himoya kunlari', value: '47', color: '#00FF9D' },
                ].map((stat, i) => (
                  <div key={i} className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(31,214,255,0.08)' }}>
                    <div className="text-xl font-black font-mono" style={{ color: stat.color }}>{stat.value}</div>
                    <div className="text-xs mt-0.5" style={{ color: '#6E8399' }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'checks' && (
            <div className="p-4 space-y-2">
              {checks.map((check, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(31,214,255,0.06)' }}>
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: check.status ? 'rgba(0,255,157,0.1)' : 'rgba(255,77,94,0.1)' }}>
                    <span className="text-sm">{check.status ? '✓' : '✗'}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium" style={{ color: check.status ? '#E2EAF0' : '#9BB5C9' }}>{check.label}</div>
                    <div className="text-xs" style={{ color: '#6E8399' }}>{check.desc}</div>
                  </div>
                  <span className="text-xs font-bold font-mono flex-shrink-0" style={{ color: check.status ? '#00FF9D' : '#FF4D5E' }}>{check.impact}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'recommendations' && (
            <div className="p-4 space-y-3">
              {recommendations.map((rec, i) => (
                <div key={i} className="flex gap-3 p-3.5 rounded-xl" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(31,214,255,0.06)' }}>
                  <span className="text-lg flex-shrink-0">{rec.icon}</span>
                  <div>
                    <div className="text-xs font-semibold uppercase mb-1" style={{ color: rec.priority === 'yuqori' ? '#FF4D5E' : rec.priority === "o'rta" ? '#FFB800' : '#00FF9D' }}>
                      {rec.priority} ustuvorlik
                    </div>
                    <p className="text-sm" style={{ color: '#9BB5C9' }}>{rec.text}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
