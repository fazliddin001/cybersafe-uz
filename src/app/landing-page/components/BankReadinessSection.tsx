'use client';
import React, { useEffect, useRef, useState } from 'react';

const banks = [
  { name: 'Kapitalbank', abbr: 'KB', color: '#1FD6FF' },
  { name: 'Ipoteka Bank', abbr: 'IB', color: '#00FF9D' },
  { name: 'Hamkorbank', abbr: 'HB', color: '#FFC857' },
  { name: 'Agrobank', abbr: 'AB', color: '#1FD6FF' },
  { name: 'Asaka Bank', abbr: 'AS', color: '#00FF9D' },
  { name: 'Xalq Banki', abbr: 'XB', color: '#FFC857' },
  { name: 'Uzpromstroybank', abbr: 'UP', color: '#1FD6FF' },
  { name: 'Aloqabank', abbr: 'AL', color: '#00FF9D' },
];

const features = [
  { icon: '🔗', title: 'Modulli Konnektör', desc: 'Har bir bank uchun alohida adapter arxitekturasi' },
  { icon: '🔐', title: 'Webhook Autentifikatsiya', desc: 'HMAC-SHA256 imzolangan so\'rovlar' },
  { icon: '📋', title: 'Regulyatorlik Muvofiqlik', desc: 'O\'zbekiston Markaziy Banki talablariga mos' },
  { icon: '⚡', title: 'Real Vaqtli Ogohlantirishlar', desc: 'Shubhali tranzaksiyalar uchun darhol signal' },
];

export default function BankReadinessSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref?.current) observer?.observe(ref?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="bank-readiness" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #07111F 0%, #0A1628 100%)' }}>
      <div className="absolute inset-0 cyber-grid-bg opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,200,87,0.3), transparent)' }} />
      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider" style={{ background: 'rgba(255,200,87,0.08)', border: '1px solid rgba(255,200,87,0.25)', color: '#FFC857' }}>
            Bank Integratsiyasi
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: '#EAF6FF' }}>
            O'zbekiston banklari bilan
            <br />
            <span style={{ background: 'linear-gradient(135deg, #FFC857 0%, #FF8C00 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              integratsiyaga tayyor
            </span>
          </h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: '#9BB5C9' }}>
            Haqiqiy integratsiya rasmiy API shartnomalar, xavfsizlik tekshiruvi va regulyatorlik muvofiqligini talab qiladi.
            Quyidagi arxitektura kelajakdagi integratsiya uchun tayyor.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left: Bank Grid */}
          <div className="space-y-6">
            <div className="grid grid-cols-4 gap-3">
              {banks?.map((bank, i) => (
                <div
                  key={i}
                  className={`rounded-xl p-3 text-center transition-all duration-500 cursor-default ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
                  style={{
                    background: 'rgba(10,22,40,0.8)',
                    border: `1px solid rgba(${bank?.color === '#1FD6FF' ? '31,214,255' : bank?.color === '#00FF9D' ? '0,255,157' : '255,200,87'}, 0.15)`,
                    transitionDelay: `${i * 60}ms`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = bank?.color + '50';
                    e.currentTarget.style.boxShadow = `0 0 20px ${bank?.color}15`;
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = `rgba(${bank?.color === '#1FD6FF' ? '31,214,255' : bank?.color === '#00FF9D' ? '0,255,157' : '255,200,87'}, 0.15)`;
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center mx-auto mb-2 text-xs font-bold font-mono" style={{ background: `${bank?.color}15`, color: bank?.color }}>
                    {bank?.abbr}
                  </div>
                  <div className="text-xs leading-tight" style={{ color: '#6E8399' }}>{bank?.name}</div>
                </div>
              ))}
            </div>

            {/* Disclaimer */}
            <div className="rounded-xl p-4" style={{ background: 'rgba(255,200,87,0.05)', border: '1px solid rgba(255,200,87,0.15)' }}>
              <div className="flex items-start gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFC857" strokeWidth="2" className="flex-shrink-0 mt-0.5">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <p className="text-xs leading-relaxed" style={{ color: '#9BB5C9' }}>
                  <span style={{ color: '#FFC857', fontWeight: 600 }}>Muhim eslatma:</span> Haqiqiy bank integratsiyasi rasmiy API shartnomalar, xavfsizlik auditi va Markaziy Bank ruxsatini talab qiladi. Bu demo arxitektura kelajakdagi integratsiya imkoniyatini ko'rsatadi.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Features */}
          <div className="space-y-4">
            {features?.map((f, i) => (
              <div
                key={i}
                className={`flex items-start gap-4 rounded-xl p-5 transition-all duration-500 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
                style={{
                  background: 'rgba(10,22,40,0.7)',
                  border: '1px solid rgba(31,214,255,0.1)',
                  transitionDelay: `${i * 100}ms`,
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(31,214,255,0.3)'; e.currentTarget.style.transform = 'translateX(4px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(31,214,255,0.1)'; e.currentTarget.style.transform = 'translateX(0)'; }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-xl" style={{ background: 'rgba(31,214,255,0.08)', border: '1px solid rgba(31,214,255,0.15)' }}>
                  {f?.icon}
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-1" style={{ color: '#EAF6FF' }}>{f?.title}</h4>
                  <p className="text-xs leading-relaxed" style={{ color: '#9BB5C9' }}>{f?.desc}</p>
                </div>
              </div>
            ))}

            {/* Architecture note */}
            <div className="rounded-xl p-5" style={{ background: 'rgba(0,255,157,0.04)', border: '1px solid rgba(0,255,157,0.15)' }}>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full" style={{ background: '#00FF9D' }} />
                <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#00FF9D' }}>Texnik Arxitektura</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {['TLS 1.3', 'AES-256', 'JWT Tokens', 'Rate Limiting', 'Audit Logs', 'RBAC']?.map((tech) => (
                  <div key={tech} className="flex items-center gap-1.5">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#00FF9D" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span className="text-xs font-mono" style={{ color: '#9BB5C9' }}>{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
