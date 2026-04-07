'use client';
import React, { useRef, useEffect } from 'react';
import Link from 'next/link';

interface ProfileDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSessions: () => void;
}

const menuItems = [
  { label: 'Profil', icon: '👤', href: '/security-dashboard', desc: 'Shaxsiy ma\'lumotlar' },
  { label: 'Sozlamalar', icon: '⚙️', href: '/security-dashboard', desc: 'Ilova sozlamalari' },
  { label: 'Xavfsizlik sozlamalari', icon: '🔐', href: '/security-dashboard', desc: 'Parol, 2FA, OTP' },
  { label: 'Qurilmalar', icon: '📱', href: '/security-dashboard', desc: 'Ishonchli qurilmalar' },
];

export default function ProfileDropdown({ isOpen, onClose, onOpenSessions }: ProfileDropdownProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    if (isOpen) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={ref}
      className="absolute top-full right-0 mt-2 w-64 rounded-2xl overflow-hidden z-[180]"
      style={{
        background: 'rgba(7, 17, 31, 0.98)',
        border: '1px solid rgba(31, 214, 255, 0.15)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 30px rgba(31,214,255,0.08)',
      }}
    >
      {/* User Info */}
      <div className="px-4 py-4 border-b" style={{ borderColor: 'rgba(31, 214, 255, 0.08)', background: 'rgba(31, 214, 255, 0.03)' }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #1FD6FF 0%, #00FF9D 100%)', color: '#030712' }}>
            A
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold truncate" style={{ color: '#E2EAF0' }}>Abdulloh Karimov</div>
            <div className="text-xs truncate" style={{ color: '#6E8399' }}>+998 90 123 45 67</div>
          </div>
        </div>
        <div className="mt-2.5 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#00FF9D' }} />
          <span className="text-xs font-medium" style={{ color: '#00FF9D' }}>Himoyalangan</span>
          <span className="ml-auto text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(0,255,157,0.1)', color: '#00FF9D' }}>78 ball</span>
        </div>
      </div>

      {/* Menu Items */}
      <div className="py-1.5">
        {menuItems.map((item, i) => (
          <Link
            key={i}
            href={item.href}
            onClick={onClose}
            className="flex items-center gap-3 px-4 py-2.5 transition-all"
            style={{ color: '#9BB5C9' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(31, 214, 255, 0.06)'; e.currentTarget.style.color = '#E2EAF0'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#9BB5C9'; }}
          >
            <span className="text-base w-6 text-center">{item.icon}</span>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium">{item.label}</div>
              <div className="text-xs" style={{ color: '#4A6070' }}>{item.desc}</div>
            </div>
          </Link>
        ))}

        {/* Active Sessions */}
        <button
          onClick={() => { onClose(); onOpenSessions(); }}
          className="w-full flex items-center gap-3 px-4 py-2.5 transition-all text-left"
          style={{ color: '#9BB5C9' }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(31, 214, 255, 0.06)'; e.currentTarget.style.color = '#E2EAF0'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#9BB5C9'; }}
        >
          <span className="text-base w-6 text-center">🖥️</span>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium">Faol sessiyalar</div>
            <div className="text-xs" style={{ color: '#4A6070' }}>Kirish tarixi va qurilmalar</div>
          </div>
          <span className="text-xs px-1.5 py-0.5 rounded-full" style={{ background: 'rgba(255,184,0,0.15)', color: '#FFB800' }}>2</span>
        </button>
      </div>

      {/* Divider */}
      <div className="border-t mx-3" style={{ borderColor: 'rgba(31, 214, 255, 0.06)' }} />

      {/* Logout */}
      <div className="py-1.5">
        <Link
          href="/sign-up-login-screen"
          onClick={onClose}
          className="flex items-center gap-3 px-4 py-2.5 transition-all"
          style={{ color: '#FF4D5E' }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255, 77, 94, 0.08)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
        >
          <span className="text-base w-6 text-center">🚪</span>
          <span className="text-sm font-medium">Chiqish</span>
        </Link>
      </div>
    </div>
  );
}
