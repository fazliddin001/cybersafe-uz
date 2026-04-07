'use client';
import React, { useState } from 'react';

interface SecuritySettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type SecTab = 'mfa' | 'devices' | 'sessions' | 'activity' | 'password';

interface TrustedDevice {
  id: string;
  name: string;
  os: string;
  location: string;
  lastSeen: string;
  isCurrent: boolean;
}

interface LoginEvent {
  id: string;
  date: string;
  device: string;
  location: string;
  ip: string;
  status: 'success' | 'failed' | 'blocked';
}

const MOCK_DEVICES: TrustedDevice[] = [
  { id: '1', name: 'iPhone 15 Pro', os: 'iOS 17.4', location: 'Toshkent, UZ', lastSeen: 'Hozir', isCurrent: true },
  { id: '2', name: 'MacBook Pro', os: 'macOS 14.3', location: 'Toshkent, UZ', lastSeen: '2 soat oldin', isCurrent: false },
  { id: '3', name: 'Samsung Galaxy S24', os: 'Android 14', location: 'Samarqand, UZ', lastSeen: '3 kun oldin', isCurrent: false },
];

const MOCK_ACTIVITY: LoginEvent[] = [
  { id: '1', date: '2026-04-03 10:05', device: 'iPhone 15 Pro', location: 'Toshkent, UZ', ip: '91.185.x.x', status: 'success' },
  { id: '2', date: '2026-04-03 08:22', device: 'MacBook Pro', location: 'Toshkent, UZ', ip: '91.185.x.x', status: 'success' },
  { id: '3', date: '2026-04-02 23:14', device: 'Noma\'lum qurilma', location: 'Moskva, RU', ip: '185.220.x.x', status: 'blocked' },
  { id: '4', date: '2026-04-02 19:47', device: 'Chrome / Windows', location: 'Toshkent, UZ', ip: '91.185.x.x', status: 'success' },
  { id: '5', date: '2026-04-01 14:30', device: 'Noma\'lum qurilma', location: 'Angren, UZ', ip: '213.230.x.x', status: 'failed' },
];

export default function SecuritySettingsModal({ isOpen, onClose }: SecuritySettingsModalProps) {
  const [activeTab, setActiveTab] = useState<SecTab>('mfa');
  const [mfaEnabled, setMfaEnabled] = useState(false);
  const [mfaMethod, setMfaMethod] = useState<'sms' | 'totp' | 'email'>('sms');
  const [backupCodesVisible, setBackupCodesVisible] = useState(false);
  const [devices, setDevices] = useState<TrustedDevice[]>(MOCK_DEVICES);
  const [terminatingAll, setTerminatingAll] = useState(false);
  const [terminatedAll, setTerminatedAll] = useState(false);
  const [passwords, setPasswords] = useState({ current: '', newPass: '', confirm: '' });
  const [pwdStrength, setPwdStrength] = useState(0);
  const [pwdChanged, setPwdChanged] = useState(false);
  const [pwdError, setPwdError] = useState('');

  if (!isOpen) return null;

  const tabs: { id: SecTab; label: string; icon: string }[] = [
    { id: 'mfa', label: '2FA/MFA', icon: '🔐' },
    { id: 'devices', label: 'Qurilmalar', icon: '📱' },
    { id: 'sessions', label: 'Sessiyalar', icon: '🖥' },
    { id: 'activity', label: 'Faollik', icon: '📋' },
    { id: 'password', label: 'Parol', icon: '🔑' },
  ];

  const removeDevice = (id: string) => {
    setDevices(prev => prev.filter(d => d.id !== id));
  };

  const handleTerminateAll = () => {
    setTerminatingAll(true);
    setTimeout(() => {
      setTerminatingAll(false);
      setTerminatedAll(true);
    }, 1500);
  };

  const calcStrength = (val: string) => {
    let score = 0;
    if (val.length >= 8) score++;
    if (val.length >= 12) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;
    return score;
  };

  const handlePasswordChange = (field: keyof typeof passwords, val: string) => {
    const updated = { ...passwords, [field]: val };
    setPasswords(updated);
    if (field === 'newPass') setPwdStrength(calcStrength(val));
    setPwdError('');
    setPwdChanged(false);
  };

  const handleSavePassword = () => {
    if (!passwords.current) { setPwdError('Joriy parolni kiriting'); return; }
    if (passwords.newPass.length < 8) { setPwdError('Yangi parol kamida 8 ta belgidan iborat bo\'lishi kerak'); return; }
    if (passwords.newPass !== passwords.confirm) { setPwdError('Parollar mos kelmaydi'); return; }
    setPwdChanged(true);
    setPasswords({ current: '', newPass: '', confirm: '' });
    setPwdStrength(0);
  };

  const strengthColors = ['#FF4D5E', '#FF4D5E', '#FFB800', '#FFB800', '#00FF9D', '#00FF9D'];
  const strengthLabels = ['', 'Juda zaif', 'Zaif', "O\'rtacha", 'Kuchli', 'Juda kuchli'];

  const statusStyle = (s: LoginEvent['status']) => {
    if (s === 'success') return { color: '#00FF9D', bg: 'rgba(0,255,157,0.1)', border: 'rgba(0,255,157,0.25)', label: 'Muvaffaqiyatli' };
    if (s === 'failed') return { color: '#FFB800', bg: 'rgba(255,184,0,0.1)', border: 'rgba(255,184,0,0.25)', label: 'Muvaffaqiyatsiz' };
    return { color: '#FF4D5E', bg: 'rgba(255,77,94,0.1)', border: 'rgba(255,77,94,0.25)', label: 'Bloklangan' };
  };

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center p-4"
      style={{ background: 'rgba(3, 7, 18, 0.92)', backdropFilter: 'blur(12px)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl overflow-hidden flex flex-col"
        style={{
          background: 'rgba(7, 17, 31, 0.99)',
          border: '1px solid rgba(31, 214, 255, 0.2)',
          boxShadow: '0 0 100px rgba(31, 214, 255, 0.08), 0 40px 80px rgba(0,0,0,0.7)',
          maxHeight: '92vh',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4 flex-shrink-0"
          style={{ borderBottom: '1px solid rgba(31, 214, 255, 0.1)' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(31, 214, 255, 0.1)', border: '1px solid rgba(31, 214, 255, 0.25)' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="1.8" strokeLinecap="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </div>
            <div>
              <h2 className="font-bold text-base" style={{ color: '#E2EAF0' }}>Xavfsizlik sozlamalari</h2>
              <p className="text-xs" style={{ color: '#6E8399' }}>2FA, qurilmalar, sessiyalar va parol</p>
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

          {/* ── 2FA / MFA ── */}
          {activeTab === 'mfa' && (
            <div className="p-5 space-y-4">
              {/* Master toggle */}
              <div
                className="flex items-center justify-between p-4 rounded-xl"
                style={{
                  background: mfaEnabled ? 'rgba(0,255,157,0.06)' : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${mfaEnabled ? 'rgba(0,255,157,0.2)' : 'rgba(31,214,255,0.08)'}`,
                }}
              >
                <div>
                  <div className="text-sm font-semibold" style={{ color: '#E2EAF0' }}>Ikki bosqichli autentifikatsiya</div>
                  <div className="text-xs mt-0.5" style={{ color: '#6E8399' }}>Hisobingizni qo'shimcha himoya qatlami bilan mustahkamlang</div>
                  {mfaEnabled && (
                    <div className="flex items-center gap-1.5 mt-2">
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      <span className="text-xs font-medium" style={{ color: '#00FF9D' }}>Faol — Himoyalangan</span>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => setMfaEnabled(v => !v)}
                  className="relative w-12 h-6 rounded-full flex-shrink-0 transition-all duration-200"
                  style={{
                    background: mfaEnabled ? '#00FF9D' : 'rgba(74, 96, 112, 0.4)',
                    boxShadow: mfaEnabled ? '0 0 14px rgba(0,255,157,0.5)' : 'none',
                  }}
                  role="switch"
                  aria-checked={mfaEnabled}
                >
                  <span
                    className="absolute top-0.5 w-5 h-5 rounded-full transition-all duration-200"
                    style={{ left: mfaEnabled ? '26px' : '2px', background: '#fff', boxShadow: '0 1px 4px rgba(0,0,0,0.4)' }}
                  />
                </button>
              </div>

              {/* Method selector */}
              {mfaEnabled && (
                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: '#6E8399' }}>Usulni tanlang</div>
                  {([
                    { id: 'sms', label: 'SMS orqali OTP', desc: '+998 ** *** ** **', icon: '📱' },
                    { id: 'totp', label: 'Autentifikator ilovasi', desc: 'Google Authenticator, Authy', icon: '🔑' },
                    { id: 'email', label: 'Email orqali', desc: 'u***@gmail.com', icon: '📧' },
                  ] as const).map(m => (
                    <button
                      key={m.id}
                      onClick={() => setMfaMethod(m.id)}
                      className="w-full flex items-center gap-3 p-3.5 rounded-xl text-left transition-all"
                      style={{
                        background: mfaMethod === m.id ? 'rgba(31,214,255,0.08)' : 'rgba(255,255,255,0.02)',
                        border: `1px solid ${mfaMethod === m.id ? 'rgba(31,214,255,0.3)' : 'rgba(31,214,255,0.06)'}`,
                      }}
                    >
                      <span className="text-xl">{m.icon}</span>
                      <div className="flex-1">
                        <div className="text-sm font-medium" style={{ color: '#E2EAF0' }}>{m.label}</div>
                        <div className="text-xs" style={{ color: '#6E8399' }}>{m.desc}</div>
                      </div>
                      <div
                        className="w-4 h-4 rounded-full border-2 flex items-center justify-center"
                        style={{ borderColor: mfaMethod === m.id ? '#1FD6FF' : '#4A6070' }}
                      >
                        {mfaMethod === m.id && <div className="w-2 h-2 rounded-full" style={{ background: '#1FD6FF' }} />}
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* Backup codes */}
              {mfaEnabled && (
                <div
                  className="p-4 rounded-xl space-y-3"
                  style={{ background: 'rgba(167,139,250,0.06)', border: '1px solid rgba(167,139,250,0.18)' }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold" style={{ color: '#E2EAF0' }}>Zaxira kodlar</div>
                      <div className="text-xs" style={{ color: '#6E8399' }}>Qurilmangizga kirish imkoni bo'lmasa foydalaning</div>
                    </div>
                    <button
                      onClick={() => setBackupCodesVisible(v => !v)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                      style={{ background: 'rgba(167,139,250,0.12)', color: '#A78BFA', border: '1px solid rgba(167,139,250,0.25)' }}
                    >
                      {backupCodesVisible ? 'Yashirish' : 'Ko\'rish'}
                    </button>
                  </div>
                  {backupCodesVisible && (
                    <div className="grid grid-cols-2 gap-2">
                      {['A3F2-9K1X', 'B7M4-2P8Q', 'C1N6-5R3W', 'D9L0-7T4Y', 'E5J8-1V6Z', 'F2H3-8U0S'].map(code => (
                        <div
                          key={code}
                          className="text-center py-2 rounded-lg font-mono text-xs font-bold tracking-widest"
                          style={{ background: 'rgba(167,139,250,0.1)', color: '#A78BFA', border: '1px solid rgba(167,139,250,0.2)' }}
                        >
                          {code}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {!mfaEnabled && (
                <div
                  className="p-3.5 rounded-xl flex items-start gap-2.5"
                  style={{ background: 'rgba(255,184,0,0.06)', border: '1px solid rgba(255,184,0,0.18)' }}
                >
                  <span className="text-base flex-shrink-0">⚠️</span>
                  <p className="text-xs leading-relaxed" style={{ color: '#9BB5C9' }}>
                    2FA o'chirilgan. Hisobingiz faqat parol bilan himoyalangan. Xavfsizlikni oshirish uchun 2FA ni yoqing.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* ── Trusted Devices ── */}
          {activeTab === 'devices' && (
            <div className="p-5 space-y-3">
              <div className="flex items-center justify-between mb-1">
                <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#6E8399' }}>
                  Ishonchli qurilmalar ({devices.length})
                </div>
                {devices.length > 0 && (
                  <button
                    onClick={() => setDevices([])}
                    className="text-xs px-3 py-1 rounded-lg transition-all"
                    style={{ color: '#FF4D5E', background: 'rgba(255,77,94,0.08)', border: '1px solid rgba(255,77,94,0.2)' }}
                  >
                    Barchasini o'chirish
                  </button>
                )}
              </div>
              {devices.length === 0 ? (
                <div className="text-center py-10" style={{ color: '#4A6070' }}>
                  <div className="text-3xl mb-2">📱</div>
                  <div className="text-sm">Ishonchli qurilmalar yo'q</div>
                </div>
              ) : (
                devices.map(device => (
                  <div
                    key={device.id}
                    className="flex items-start gap-3 p-4 rounded-xl"
                    style={{
                      background: device.isCurrent ? 'rgba(0,255,157,0.05)' : 'rgba(255,255,255,0.02)',
                      border: `1px solid ${device.isCurrent ? 'rgba(0,255,157,0.2)' : 'rgba(31,214,255,0.07)'}`,
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(31,214,255,0.08)', border: '1px solid rgba(31,214,255,0.15)' }}
                    >
                      <span className="text-lg">{device.name.includes('iPhone') || device.name.includes('Samsung') ? '📱' : '💻'}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold" style={{ color: '#E2EAF0' }}>{device.name}</span>
                        {device.isCurrent && (
                          <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: 'rgba(0,255,157,0.12)', color: '#00FF9D' }}>
                            Joriy
                          </span>
                        )}
                      </div>
                      <div className="text-xs mt-0.5" style={{ color: '#6E8399' }}>{device.os} · {device.location}</div>
                      <div className="text-xs mt-0.5" style={{ color: '#4A6070' }}>Oxirgi faollik: {device.lastSeen}</div>
                    </div>
                    {!device.isCurrent && (
                      <button
                        onClick={() => removeDevice(device.id)}
                        className="p-1.5 rounded-lg transition-all flex-shrink-0"
                        style={{ color: '#FF4D5E', background: 'rgba(255,77,94,0.08)', border: '1px solid rgba(255,77,94,0.18)' }}
                        title="Qurilmani o'chirish"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                  </div>
                ))
              )}
              <div
                className="p-3 rounded-xl flex items-start gap-2"
                style={{ background: 'rgba(31,214,255,0.04)', border: '1px solid rgba(31,214,255,0.1)' }}
              >
                <span className="text-sm flex-shrink-0">ℹ️</span>
                <p className="text-xs leading-relaxed" style={{ color: '#6E8399' }}>
                  Ishonchli qurilmalar ro'yxatidan o'chirilgan qurilmalar keyingi kirishda 2FA ni qayta talab qiladi.
                </p>
              </div>
            </div>
          )}

          {/* ── Session Termination ── */}
          {activeTab === 'sessions' && (
            <div className="p-5 space-y-4">
              <div
                className="p-4 rounded-xl"
                style={{ background: 'rgba(0,255,157,0.05)', border: '1px solid rgba(0,255,157,0.18)' }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-sm font-semibold" style={{ color: '#00FF9D' }}>Joriy sessiya</span>
                </div>
                <div className="text-xs" style={{ color: '#9BB5C9' }}>iPhone 15 Pro · Toshkent, UZ · 91.185.x.x</div>
                <div className="text-xs mt-0.5" style={{ color: '#4A6070' }}>Boshlangan: 2026-04-03 09:45 · Faol</div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#6E8399' }}>Boshqa faol sessiyalar</div>
                {[
                  { device: 'MacBook Pro', location: 'Toshkent, UZ', ip: '91.185.x.x', started: '2026-04-03 08:22' },
                  { device: 'Chrome / Windows', location: 'Toshkent, UZ', ip: '91.185.x.x', started: '2026-04-02 20:10' },
                ].map((s, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3.5 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(31,214,255,0.07)' }}
                  >
                    <span className="text-lg">💻</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium" style={{ color: '#E2EAF0' }}>{s.device}</div>
                      <div className="text-xs" style={{ color: '#6E8399' }}>{s.location} · {s.ip}</div>
                      <div className="text-xs" style={{ color: '#4A6070' }}>Boshlangan: {s.started}</div>
                    </div>
                  </div>
                ))}
              </div>

              {terminatedAll ? (
                <div
                  className="p-4 rounded-xl text-center"
                  style={{ background: 'rgba(0,255,157,0.08)', border: '1px solid rgba(0,255,157,0.25)' }}
                >
                  <div className="text-2xl mb-1">✅</div>
                  <div className="text-sm font-semibold" style={{ color: '#00FF9D' }}>Barcha sessiyalar tugatildi</div>
                  <div className="text-xs mt-1" style={{ color: '#6E8399' }}>Faqat joriy sessiya faol qoldi</div>
                </div>
              ) : (
                <button
                  onClick={handleTerminateAll}
                  disabled={terminatingAll}
                  className="w-full py-3 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2"
                  style={{
                    background: terminatingAll ? 'rgba(255,77,94,0.05)' : 'rgba(255,77,94,0.1)',
                    color: '#FF4D5E',
                    border: '1px solid rgba(255,77,94,0.25)',
                    opacity: terminatingAll ? 0.7 : 1,
                  }}
                >
                  {terminatingAll ? (
                    <>
                      <span className="w-4 h-4 border-2 border-red-400 border-t-transparent rounded-full animate-spin" />
                      Tugatilmoqda...
                    </>
                  ) : (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <polyline points="16 17 21 12 16 7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                      </svg>
                      Barcha sessiyalarni tugatish
                    </>
                  )}
                </button>
              )}

              <div
                className="p-3 rounded-xl flex items-start gap-2"
                style={{ background: 'rgba(255,184,0,0.05)', border: '1px solid rgba(255,184,0,0.15)' }}
              >
                <span className="text-sm flex-shrink-0">⚠️</span>
                <p className="text-xs leading-relaxed" style={{ color: '#9BB5C9' }}>
                  Barcha sessiyalarni tugatish joriy qurilmadan tashqari barcha qurilmalardan chiqaradi. Shubhali faollik sezgan bo'lsangiz foydalaning.
                </p>
              </div>
            </div>
          )}

          {/* ── Login Activity Log ── */}
          {activeTab === 'activity' && (
            <div className="p-5 space-y-3">
              <div className="flex items-center justify-between mb-1">
                <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#6E8399' }}>
                  Kirish tarixi (so'nggi 30 kun)
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: '#FF4D5E' }} />
                  <span className="text-xs" style={{ color: '#6E8399' }}>1 shubhali</span>
                </div>
              </div>
              {MOCK_ACTIVITY.map(event => {
                const s = statusStyle(event.status);
                return (
                  <div
                    key={event.id}
                    className="flex items-start gap-3 p-3.5 rounded-xl"
                    style={{
                      background: event.status !== 'success' ? `${s.bg}` : 'rgba(255,255,255,0.02)',
                      border: `1px solid ${event.status !== 'success' ? s.border : 'rgba(31,214,255,0.07)'}`,
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: s.bg, border: `1px solid ${s.border}` }}
                    >
                      <span className="text-sm">{event.status === 'success' ? '✅' : event.status === 'failed' ? '⚠️' : '🚫'}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-medium" style={{ color: '#E2EAF0' }}>{event.device}</span>
                        <span
                          className="text-xs px-2 py-0.5 rounded-full font-medium"
                          style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}` }}
                        >
                          {s.label}
                        </span>
                      </div>
                      <div className="text-xs mt-0.5" style={{ color: '#6E8399' }}>{event.location} · {event.ip}</div>
                      <div className="text-xs mt-0.5" style={{ color: '#4A6070' }}>{event.date}</div>
                    </div>
                  </div>
                );
              })}
              <div
                className="p-3 rounded-xl flex items-start gap-2"
                style={{ background: 'rgba(255,77,94,0.05)', border: '1px solid rgba(255,77,94,0.15)' }}
              >
                <span className="text-sm flex-shrink-0">🚫</span>
                <p className="text-xs leading-relaxed" style={{ color: '#9BB5C9' }}>
                  Moskva, RU dan kirish urinishi bloklandi. Agar bu siz bo'lmasangiz, parolingizni darhol o'zgartiring va 2FA ni yoqing.
                </p>
              </div>
            </div>
          )}

          {/* ── Password Change ── */}
          {activeTab === 'password' && (
            <div className="p-5 space-y-4">
              {pwdChanged && (
                <div
                  className="p-3.5 rounded-xl flex items-center gap-2.5"
                  style={{ background: 'rgba(0,255,157,0.08)', border: '1px solid rgba(0,255,157,0.25)' }}
                >
                  <span className="text-lg">✅</span>
                  <div>
                    <div className="text-sm font-semibold" style={{ color: '#00FF9D' }}>Parol muvaffaqiyatli o'zgartirildi</div>
                    <div className="text-xs" style={{ color: '#6E8399' }}>Barcha qurilmalarda yangi parol faol</div>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {([
                  { field: 'current' as const, label: 'Joriy parol', placeholder: '••••••••' },
                  { field: 'newPass' as const, label: 'Yangi parol', placeholder: 'Kamida 8 ta belgi' },
                  { field: 'confirm' as const, label: 'Yangi parolni tasdiqlang', placeholder: '••••••••' },
                ]).map(({ field, label, placeholder }) => (
                  <div key={field}>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: '#9BB5C9' }}>{label}</label>
                    <input
                      type="password"
                      value={passwords[field]}
                      onChange={e => handlePasswordChange(field, e.target.value)}
                      placeholder={placeholder}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                      style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(31,214,255,0.15)',
                        color: '#E2EAF0',
                      }}
                      onFocus={e => { e.currentTarget.style.borderColor = 'rgba(31,214,255,0.4)'; }}
                      onBlur={e => { e.currentTarget.style.borderColor = 'rgba(31,214,255,0.15)'; }}
                    />
                  </div>
                ))}
              </div>

              {/* Strength meter */}
              {passwords.newPass.length > 0 && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs" style={{ color: '#6E8399' }}>Parol kuchi</span>
                    <span className="text-xs font-semibold" style={{ color: strengthColors[pwdStrength] }}>
                      {strengthLabels[pwdStrength]}
                    </span>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(i => (
                      <div
                        key={i}
                        className="flex-1 h-1.5 rounded-full transition-all duration-300"
                        style={{
                          background: i <= pwdStrength ? strengthColors[pwdStrength] : 'rgba(74,96,112,0.3)',
                          boxShadow: i <= pwdStrength ? `0 0 6px ${strengthColors[pwdStrength]}60` : 'none',
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {pwdError && (
                <div
                  className="p-3 rounded-xl flex items-center gap-2"
                  style={{ background: 'rgba(255,77,94,0.08)', border: '1px solid rgba(255,77,94,0.2)' }}
                >
                  <span className="text-sm">⚠️</span>
                  <span className="text-xs" style={{ color: '#FF4D5E' }}>{pwdError}</span>
                </div>
              )}

              <div
                className="p-3 rounded-xl space-y-1"
                style={{ background: 'rgba(31,214,255,0.04)', border: '1px solid rgba(31,214,255,0.1)' }}
              >
                <div className="text-xs font-semibold" style={{ color: '#1FD6FF' }}>Kuchli parol uchun maslahatlar</div>
                {[
                  'Kamida 12 ta belgi ishlating',
                  'Katta va kichik harflarni aralashtiring',
                  'Raqam va maxsus belgilar qo\'shing',
                  'Shaxsiy ma\'lumotlardan foydalanmang',
                ].map((tip, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <span className="text-xs" style={{ color: '#1FD6FF' }}>•</span>
                    <span className="text-xs" style={{ color: '#6E8399' }}>{tip}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={handleSavePassword}
                className="w-full py-3 rounded-xl text-sm font-semibold transition-all"
                style={{
                  background: 'linear-gradient(135deg, rgba(31,214,255,0.15), rgba(0,255,157,0.1))',
                  color: '#1FD6FF',
                  border: '1px solid rgba(31,214,255,0.3)',
                  boxShadow: '0 0 20px rgba(31,214,255,0.1)',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'linear-gradient(135deg, rgba(31,214,255,0.22), rgba(0,255,157,0.15))'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'linear-gradient(135deg, rgba(31,214,255,0.15), rgba(0,255,157,0.1))'; }}
              >
                Parolni saqlash
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className="px-6 py-3 flex items-center justify-between flex-shrink-0"
          style={{ borderTop: '1px solid rgba(31, 214, 255, 0.06)' }}
        >
          <span className="text-xs" style={{ color: '#4A6070' }}>AES-256 · TLS 1.3 · Zero-knowledge</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl text-xs font-semibold transition-all"
            style={{ background: 'rgba(31, 214, 255, 0.1)', color: '#1FD6FF', border: '1px solid rgba(31, 214, 255, 0.2)' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(31, 214, 255, 0.18)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(31, 214, 255, 0.1)'; }}
          >
            Yopish
          </button>
        </div>
      </div>
    </div>
  );
}
