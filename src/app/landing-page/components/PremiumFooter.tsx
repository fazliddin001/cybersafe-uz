'use client';
import React from 'react';
import Link from 'next/link';
import CyberSafeLogo from '@/components/ui/CyberSafeLogo';

const links = {
  Mahsulot: [
    { label: 'Xavfsizlik Paneli', href: '/security-dashboard' },
    { label: 'Qo\'ng\'iroq Himoyasi', href: '/call-protection' },
    { label: 'Bloklangan Raqamlar', href: '/blocked-numbers' },
    { label: 'AI Yordamchi', href: '/ai-assistant' },
    { label: 'Ta\'lim', href: '/education' },
  ],
  Platforma: [
    { label: 'Imkoniyatlar', href: '#features' },
    { label: 'Qanday Ishlaydi', href: '#how-it-works' },
    { label: 'Bank Integratsiyasi', href: '#bank-readiness' },
    { label: 'Xavfsizlik Standartlari', href: '#trust' },
    { label: 'FAQ', href: '#faq' },
  ],
  Huquqiy: [
    { label: 'Maxfiylik Siyosati', href: '#' },
    { label: 'Foydalanish Shartlari', href: '#' },
    { label: 'Cookie Siyosati', href: '#' },
    { label: 'Ma\'lumot Himoyasi', href: '#' },
  ],
};

export default function PremiumFooter() {
  return (
    <footer className="relative overflow-hidden" style={{ background: '#030712', borderTop: '1px solid rgba(31,214,255,0.08)' }}>
      <div className="absolute inset-0 cyber-grid-bg opacity-15 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Main Footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-5">
            <CyberSafeLogo variant="primary" size={32} />
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: '#6E8399' }}>
              O'zbekistonda raqamli firibgarlikdan himoya qiluvchi AI-powered kiberxavfsizlik platformasi.
            </p>
            {/* Security badges */}
            <div className="flex flex-wrap gap-2">
              {['AES-256', 'TLS 1.3', 'OWASP']?.map((badge) => (
                <span key={badge} className="text-xs px-2.5 py-1 rounded-full font-mono font-semibold" style={{ background: 'rgba(31,214,255,0.06)', border: '1px solid rgba(31,214,255,0.15)', color: '#1FD6FF' }}>
                  {badge}
                </span>
              ))}
            </div>
            {/* Status */}
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#00FF9D' }} />
              <span className="text-xs" style={{ color: '#00FF9D' }}>Barcha tizimlar ishlayapti</span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(links)?.map(([category, items]) => (
            <div key={category} className="space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#EAF6FF' }}>{category}</h4>
              <ul className="space-y-2.5">
                {items?.map((item) => (
                  <li key={item?.label}>
                    <Link
                      href={item?.href}
                      className="text-sm transition-colors duration-200"
                      style={{ color: '#6E8399' }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#9BB5C9')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = '#6E8399')}
                    >
                      {item?.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid rgba(31,214,255,0.06)' }}>
          <p className="text-xs" style={{ color: '#6E8399' }}>
            © 2024 CyberSafe-UZ. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs" style={{ color: '#6E8399' }}>O'zbekiston · Toshkent</span>
            <div className="w-px h-3" style={{ background: 'rgba(31,214,255,0.2)' }} />
            <span className="text-xs font-mono" style={{ color: '#6E8399' }}>v1.0.0-demo</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
