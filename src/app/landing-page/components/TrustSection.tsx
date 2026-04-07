'use client';
import React, { useEffect, useRef, useState } from 'react';

const standards = [
  {
    name: 'OWASP Top 10',
    desc: 'Eng keng tarqalgan 10 ta veb xavfsizlik zaifliklariga qarshi himoya',
    status: 'Aligned',
    color: '#1FD6FF',
    icon: '🛡️',
  },
  {
    name: 'NIST CSF',
    desc: 'Kiberxavfsizlik framework — aniqlash, himoya, javob berish',
    status: 'Aligned',
    color: '#00FF9D',
    icon: '📋',
  },
  {
    name: 'ISO 27001',
    desc: 'Axborot xavfsizligi boshqaruv tizimi arxitekturasi',
    status: 'Tayyor',
    color: '#FFC857',
    icon: '🏆',
  },
  {
    name: 'OWASP ASVS',
    desc: 'Ilova xavfsizligi tekshiruvi standarti asosida qurilgan',
    status: 'Aligned',
    color: '#1FD6FF',
    icon: '✅',
  },
  {
    name: 'PCI DSS',
    desc: 'To\'lov karta ma\'lumotlari xavfsizligi — kelajakdagi tayyor',
    status: 'Kelajak',
    color: '#9BB5C9',
    icon: '💳',
  },
  {
    name: 'GDPR Mindset',
    desc: 'Foydalanuvchi ma\'lumotlari maxfiyligi va minimal ma\'lumot yig\'ish',
    status: 'Aligned',
    color: '#00FF9D',
    icon: '🔒',
  },
];

const techStack = [
  { label: 'TLS 1.3', desc: 'Transport shifrlash' },
  { label: 'AES-256', desc: 'Ma\'lumot shifrlash' },
  { label: 'JWT + Refresh', desc: 'Sessiya boshqaruvi' },
  { label: 'OTP / MFA', desc: 'Ko\'p faktorli autentifikatsiya' },
  { label: 'Rate Limiting', desc: 'Brute-force himoya' },
  { label: 'Anti-Bot', desc: 'CAPTCHA / Turnstile' },
  { label: 'Audit Logs', desc: 'Barcha amallar qayd etiladi' },
  { label: 'RBAC', desc: 'Rol asosida kirish nazorati' },
];

export default function TrustSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref?.current) observer?.observe(ref?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="trust" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #0A1628 0%, #030712 100%)' }}>
      <div className="absolute inset-0 cyber-grid-bg opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(0,255,157,0.3), transparent)' }} />
      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider" style={{ background: 'rgba(0,255,157,0.08)', border: '1px solid rgba(0,255,157,0.25)', color: '#00FF9D' }}>
            Xavfsizlik Standartlari
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: '#EAF6FF' }}>
            Xalqaro standartlarga
            <br />
            <span className="gradient-text-cyber">mos arxitektura</span>
          </h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: '#9BB5C9' }}>
            CyberSafe-UZ xalqaro kiberxavfsizlik standartlari asosida qurilgan. Sertifikatlar kelajakdagi maqsad sifatida belgilangan.
          </p>
        </div>

        {/* Standards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {standards?.map((s, i) => (
            <div
              key={i}
              className={`rounded-2xl p-5 transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={{
                background: 'rgba(10,22,40,0.7)',
                border: `1px solid rgba(${s?.color === '#1FD6FF' ? '31,214,255' : s?.color === '#00FF9D' ? '0,255,157' : s?.color === '#FFC857' ? '255,200,87' : '155,181,201'}, 0.12)`,
                transitionDelay: `${i * 80}ms`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.borderColor = s?.color + '40';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = `rgba(${s?.color === '#1FD6FF' ? '31,214,255' : s?.color === '#00FF9D' ? '0,255,157' : s?.color === '#FFC857' ? '255,200,87' : '155,181,201'}, 0.12)`;
              }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{s?.icon}</span>
                  <div>
                    <div className="text-sm font-bold font-mono" style={{ color: s?.color }}>{s?.name}</div>
                  </div>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{
                  background: s?.status === 'Kelajak' ? 'rgba(155,181,201,0.1)' : `rgba(${s?.color === '#1FD6FF' ? '31,214,255' : s?.color === '#00FF9D' ? '0,255,157' : '255,200,87'}, 0.1)`,
                  color: s?.status === 'Kelajak' ? '#9BB5C9' : s?.color,
                  border: `1px solid ${s?.status === 'Kelajak' ? '#9BB5C9' : s?.color}30`,
                }}>
                  {s?.status}
                </span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: '#9BB5C9' }}>{s?.desc}</p>
            </div>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="rounded-2xl p-8" style={{ background: 'rgba(10,22,40,0.6)', border: '1px solid rgba(31,214,255,0.1)' }}>
          <div className="flex items-center gap-2 mb-6">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="2">
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
            <span className="text-sm font-semibold" style={{ color: '#EAF6FF' }}>Texnik Xavfsizlik Qatlami</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {techStack?.map((tech, i) => (
              <div
                key={i}
                className={`rounded-xl p-3 transition-all duration-500 ${visible ? 'opacity-100' : 'opacity-0'}`}
                style={{
                  background: 'rgba(31,214,255,0.04)',
                  border: '1px solid rgba(31,214,255,0.1)',
                  transitionDelay: `${400 + i * 60}ms`,
                }}
              >
                <div className="text-xs font-bold font-mono mb-1" style={{ color: '#1FD6FF' }}>{tech?.label}</div>
                <div className="text-xs" style={{ color: '#6E8399' }}>{tech?.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
