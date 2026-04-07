'use client';
import React, { useState } from 'react';
import { useNavStore } from '@/store/useNavStore';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type SettingsTab = 'general' | 'security' | 'notifications' | 'privacy';

export default function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');
  const { openSecuritySettings } = useNavStore();
  const [settings, setSettings] = useState({
    autoBlock: true,
    liveAlerts: true,
    soundAlerts: false,
    biometric: true,
    twoFactor: false,
    sessionTimeout: '30',
    notifThreats: true,
    notifSystem: true,
    notifAI: false,
    shareAnonymous: false,
    darkMode: true,
    language: 'uz',
  });

  const toggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  if (!isOpen) return null;

  const tabs: { id: SettingsTab; label: string; icon: string }[] = [
    { id: 'general', label: 'Umumiy', icon: '⚙️' },
    { id: 'security', label: 'Xavfsizlik', icon: '🔐' },
    { id: 'notifications', label: 'Bildirishnomalar', icon: '🔔' },
    { id: 'privacy', label: 'Maxfiylik', icon: '🛡' },
  ];

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ background: 'rgba(3, 7, 18, 0.88)', backdropFilter: 'blur(10px)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl overflow-hidden flex flex-col"
        style={{
          background: 'rgba(7, 17, 31, 0.99)',
          border: '1px solid rgba(31, 214, 255, 0.18)',
          boxShadow: '0 0 80px rgba(31, 214, 255, 0.1), 0 30px 60px rgba(0,0,0,0.6)',
          maxHeight: '90vh',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4 border-b flex-shrink-0"
          style={{ borderColor: 'rgba(31, 214, 255, 0.1)' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(155, 181, 201, 0.1)', border: '1px solid rgba(155, 181, 201, 0.2)' }}
            >
              <span className="text-xl">⚙️</span>
            </div>
            <div>
              <h2 className="font-bold text-base" style={{ color: '#E2EAF0' }}>Sozlamalar</h2>
              <p className="text-xs" style={{ color: '#6E8399' }}>Ilova va xavfsizlik sozlamalari</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl transition-colors"
            style={{ color: '#6E8399' }}
            onMouseEnter={e => { e.currentTarget.style.color = '#E2EAF0'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = '#6E8399'; e.currentTarget.style.background = 'transparent'; }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b overflow-x-auto flex-shrink-0" style={{ borderColor: 'rgba(31, 214, 255, 0.06)' }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex items-center gap-1.5 px-4 py-3 text-xs font-semibold whitespace-nowrap transition-all flex-shrink-0"
              style={{
                color: activeTab === tab.id ? '#1FD6FF' : '#6E8399',
                borderBottom: activeTab === tab.id ? '2px solid #1FD6FF' : '2px solid transparent',
                background: activeTab === tab.id ? 'rgba(31, 214, 255, 0.04)' : 'transparent',
              }}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="overflow-y-auto flex-1">
          {activeTab === 'general' && (
            <div className="p-5 space-y-3">
              <ToggleRow
                label="Avtomatik bloklash"
                desc="Yuqori xavfli raqamlarni avtomatik bloklash"
                value={settings.autoBlock}
                onChange={() => toggle('autoBlock')}
                color="#1FD6FF"
              />
              <ToggleRow
                label="Jonli ogohlantirishlar"
                desc="Realtime tahdid ogohlantirishlari"
                value={settings.liveAlerts}
                onChange={() => toggle('liveAlerts')}
                color="#00FF9D"
              />
              <ToggleRow
                label="Ovozli signal"
                desc="Xavf aniqlanganda ovozli ogohlantirish"
                value={settings.soundAlerts}
                onChange={() => toggle('soundAlerts')}
                color="#FFB800"
              />
              <SelectRow
                label="Til"
                desc="Interfeys tili"
                value={settings.language}
                options={[{ value: 'uz', label: "O'zbek" }, { value: 'ru', label: 'Русский' }, { value: 'en', label: 'English' }]}
                onChange={val => setSettings(prev => ({ ...prev, language: val }))}
              />
            </div>
          )}

          {activeTab === 'security' && (
            <div className="p-5 space-y-3">
              <ToggleRow
                label="Biometrik kirish"
                desc="Barmoq izi yoki yuz orqali kirish"
                value={settings.biometric}
                onChange={() => toggle('biometric')}
                color="#00FF9D"
              />
              <ToggleRow
                label="Ikki bosqichli tekshiruv"
                desc="OTP orqali qo'shimcha himoya"
                value={settings.twoFactor}
                onChange={() => toggle('twoFactor')}
                color="#1FD6FF"
              />
              <SelectRow
                label="Sessiya muddati"
                desc="Faolsizlik vaqtidan so'ng chiqish"
                value={settings.sessionTimeout}
                options={[
                  { value: '15', label: '15 daqiqa' },
                  { value: '30', label: '30 daqiqa' },
                  { value: '60', label: '1 soat' },
                  { value: '0', label: 'Hech qachon' },
                ]}
                onChange={val => setSettings(prev => ({ ...prev, sessionTimeout: val }))}
              />
              <button
                onClick={() => { onClose(); openSecuritySettings(); }}
                className="w-full flex items-center justify-between p-3.5 rounded-xl transition-all group"
                style={{
                  background: 'rgba(31,214,255,0.06)',
                  border: '1px solid rgba(31,214,255,0.18)',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(31,214,255,0.12)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(31,214,255,0.06)'; }}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: 'rgba(31,214,255,0.1)', border: '1px solid rgba(31,214,255,0.2)' }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="1.8" strokeLinecap="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="M9 12l2 2 4-4" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-semibold" style={{ color: '#1FD6FF' }}>Xavfsizlik sozlamalari</div>
                    <div className="text-xs" style={{ color: '#6E8399' }}>2FA, qurilmalar, sessiyalar, faollik, parol</div>
                  </div>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="2" strokeLinecap="round">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
              <div
                className="p-3 rounded-xl flex items-start gap-2.5"
                style={{ background: 'rgba(0, 255, 157, 0.05)', border: '1px solid rgba(0, 255, 157, 0.15)' }}
              >
                <span className="text-sm flex-shrink-0">🔒</span>
                <p className="text-xs leading-relaxed" style={{ color: '#6E8399' }}>
                  Barcha ma&apos;lumotlar AES-256 bilan shifrlangan. TLS 1.3 orqali uzatiladi.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="p-5 space-y-3">
              <ToggleRow
                label="Tahdid ogohlantirishlari"
                desc="Yangi xavf aniqlanganda xabar"
                value={settings.notifThreats}
                onChange={() => toggle('notifThreats')}
                color="#FF4D5E"
              />
              <ToggleRow
                label="Tizim xabarlari"
                desc="Tizim holati va yangilanishlar"
                value={settings.notifSystem}
                onChange={() => toggle('notifSystem')}
                color="#9BB5C9"
              />
              <ToggleRow
                label="AI tavsiyalar"
                desc="Xavfsizlik bo'yicha AI tavsiyalari"
                value={settings.notifAI}
                onChange={() => toggle('notifAI')}
                color="#A78BFA"
              />
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="p-5 space-y-3">
              <ToggleRow
                label="Anonim statistika"
                desc="Mahsulotni yaxshilash uchun anonim ma'lumot ulashish"
                value={settings.shareAnonymous}
                onChange={() => toggle('shareAnonymous')}
                color="#9BB5C9"
              />
              <div
                className="p-3.5 rounded-xl space-y-2"
                style={{ background: 'rgba(31, 214, 255, 0.04)', border: '1px solid rgba(31, 214, 255, 0.1)' }}
              >
                <div className="text-xs font-semibold" style={{ color: '#1FD6FF' }}>Ma&apos;lumotlar siyosati</div>
                <p className="text-xs leading-relaxed" style={{ color: '#6E8399' }}>
                  Shaxsiy ma&apos;lumotlaringiz hech qachon uchinchi shaxslarga sotilmaydi. GDPR va mahalliy qonunlarga muvofiq saqlanadi.
                </p>
              </div>
              <button
                className="w-full py-2.5 rounded-xl text-sm font-medium transition-all"
                style={{ background: 'rgba(255, 77, 94, 0.08)', color: '#FF4D5E', border: '1px solid rgba(255,77,94,0.2)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255, 77, 94, 0.15)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255, 77, 94, 0.08)'; }}
              >
                Barcha ma&apos;lumotlarni o&apos;chirish
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t flex items-center justify-between" style={{ borderColor: 'rgba(31, 214, 255, 0.06)' }}>
          <span className="text-xs" style={{ color: '#4A6070' }}>CyberSafe-UZ v1.0.0</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl text-xs font-semibold transition-all"
            style={{ background: 'rgba(31, 214, 255, 0.1)', color: '#1FD6FF', border: '1px solid rgba(31, 214, 255, 0.2)' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(31, 214, 255, 0.18)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(31, 214, 255, 0.1)'; }}
          >
            Saqlash
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Sub-components ────────────────────────────────────────────────────────────

interface ToggleRowProps {
  label: string;
  desc: string;
  value: boolean;
  onChange: () => void;
  color: string;
}

function ToggleRow({ label, desc, value, onChange, color }: ToggleRowProps) {
  return (
    <div
      className="flex items-center justify-between gap-3 p-3.5 rounded-xl"
      style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(31,214,255,0.06)' }}
    >
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium" style={{ color: '#E2EAF0' }}>{label}</div>
        <div className="text-xs mt-0.5" style={{ color: '#6E8399' }}>{desc}</div>
      </div>
      <button
        onClick={onChange}
        className="relative w-11 h-6 rounded-full flex-shrink-0 transition-all duration-200"
        style={{
          background: value ? color : 'rgba(74, 96, 112, 0.4)',
          boxShadow: value ? `0 0 12px ${color}60` : 'none',
        }}
        role="switch"
        aria-checked={value}
      >
        <span
          className="absolute top-0.5 w-5 h-5 rounded-full transition-all duration-200"
          style={{
            left: value ? '22px' : '2px',
            background: '#fff',
            boxShadow: '0 1px 4px rgba(0,0,0,0.4)',
          }}
        />
      </button>
    </div>
  );
}

interface SelectRowProps {
  label: string;
  desc: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (val: string) => void;
}

function SelectRow({ label, desc, value, options, onChange }: SelectRowProps) {
  return (
    <div
      className="flex items-center justify-between gap-3 p-3.5 rounded-xl"
      style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(31,214,255,0.06)' }}
    >
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium" style={{ color: '#E2EAF0' }}>{label}</div>
        <div className="text-xs mt-0.5" style={{ color: '#6E8399' }}>{desc}</div>
      </div>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="text-xs rounded-lg px-2 py-1.5 outline-none"
        style={{
          background: 'rgba(31, 214, 255, 0.08)',
          color: '#1FD6FF',
          border: '1px solid rgba(31, 214, 255, 0.2)',
          minWidth: '90px',
        }}
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value} style={{ background: '#07111F', color: '#E2EAF0' }}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
