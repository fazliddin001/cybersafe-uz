'use client';
import React from 'react';
import AppLayout from '@/components/AppLayout';
import DeepfakeAnalyzer from '@/components/DeepfakeLab/DeepfakeAnalyzer';
import AnalysisHistory from '@/components/DeepfakeLab/AnalysisHistory';
import OfficialBankDirectory from '@/components/MoneyShield/OfficialBankDirectory';
import EmergencyKillSwitch from '@/components/MoneyShield/EmergencyKillSwitch';

const TIPS = [
  {
    icon: '🎭',
    title: 'Deepfake nima?',
    text: "Sun\'iy intellekt yordamida yaratilgan soxta ovoz yoki video. Firibgarlar bank xodimi yoki yaqin kishingiz ovozini taqlid qilishi mumkin.",
    color: '#FF4D5E',
  },
  {
    icon: '🚩',
    title: 'Xavf belgilari',
    text: "Ovozda metallga o'xshash tembr, noodatiy pauza, yoki shoshilinch so'rov bo'lsa — ehtiyot bo'ling.",
    color: '#FFB800',
  },
  {
    icon: '🛡️',
    title: 'Himoyalanish',
    text: "Hech qachon ovozli qo'ng'iroq orqali OTP, karta raqami yoki parol bermang. Rasmiy raqamga o'zingiz qayta qo'ng'iroq qiling.",
    color: '#00FF9D',
  },
];

export default function DeepfakeLabPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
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
              <h1 className="text-2xl font-black tracking-tight" style={{ color: '#E2EAF0' }}>
                Haqiqat Qalqoni
              </h1>
              <p className="text-sm" style={{ color: '#4A6070' }}>Deepfake Audio/Video Laboratoriyasi</p>
            </div>
          </div>
        </div>

        {/* Main analyzer */}
        <DeepfakeAnalyzer />

        {/* History */}
        <AnalysisHistory />

        {/* Educational tips */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TIPS?.map((tip, i) => (
            <div
              key={i}
              className="rounded-xl px-4 py-4 space-y-2"
              style={{
                background: `${tip?.color}08`,
                border: `1px solid ${tip?.color}20`,
              }}
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">{tip?.icon}</span>
                <h4 className="font-bold text-sm" style={{ color: tip?.color }}>{tip?.title}</h4>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: '#9BB5C9' }}>{tip?.text}</p>
            </div>
          ))}
        </div>

        {/* Money Shield section */}
        <div className="space-y-2">
          <h2 className="text-lg font-bold" style={{ color: '#E2EAF0' }}>Pul Qalqoni</h2>
          <p className="text-sm" style={{ color: '#4A6070' }}>Moliyaviy himoya vositalari</p>
        </div>

        <EmergencyKillSwitch />
        <OfficialBankDirectory />
      </div>
    </AppLayout>
  );
}
