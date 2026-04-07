'use client';
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import CyberSafeLogo from '@/components/ui/CyberSafeLogo';
import SearchModal from '@/components/Dashboard/SearchModal';
import NotificationDrawer from '@/components/Dashboard/NotificationDrawer';
import SecurityCenter from '@/components/Dashboard/SecurityCenter';
import ProfileDropdown from '@/components/Dashboard/ProfileDropdown';
import ActiveSessions from '@/components/Dashboard/ActiveSessions';

export default function Topbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [securityOpen, setSecurityOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [sessionsOpen, setSessionsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  // Ctrl+K shortcut for search
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const unreadCount = 3;

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 h-16"
        style={{
          background: 'rgba(7, 17, 31, 0.95)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(31, 214, 255, 0.08)',
        }}
      >
        <div className="h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/security-dashboard" className="flex items-center gap-2.5 hover:opacity-80 transition-opacity">
            <CyberSafeLogo variant="primary" size={28} />
          </Link>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2">
            {/* Search */}
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-200 group"
              style={{ color: '#6E8399', background: 'rgba(31, 214, 255, 0.04)', border: '1px solid rgba(31, 214, 255, 0.08)' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(31, 214, 255, 0.1)'; e.currentTarget.style.color = '#1FD6FF'; e.currentTarget.style.borderColor = 'rgba(31, 214, 255, 0.25)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(31, 214, 255, 0.04)'; e.currentTarget.style.color = '#6E8399'; e.currentTarget.style.borderColor = 'rgba(31, 214, 255, 0.08)'; }}
              title="Qidirish (Ctrl+K)"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
              <span className="text-xs hidden lg:block">Qidirish</span>
              <kbd className="text-xs font-mono hidden lg:block px-1.5 py-0.5 rounded" style={{ background: 'rgba(31, 214, 255, 0.08)', color: '#4A6070', border: '1px solid rgba(31, 214, 255, 0.1)', fontSize: '10px' }}>⌘K</kbd>
            </button>

            {/* Notifications */}
            <button
              onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
              className="relative p-2.5 rounded-xl transition-all duration-200"
              style={{ color: notifOpen ? '#1FD6FF' : '#6E8399', background: notifOpen ? 'rgba(31, 214, 255, 0.1)' : 'transparent' }}
              onMouseEnter={e => { if (!notifOpen) { e.currentTarget.style.background = 'rgba(31, 214, 255, 0.08)'; e.currentTarget.style.color = '#1FD6FF'; } }}
              onMouseLeave={e => { if (!notifOpen) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#6E8399'; } }}
              title="Bildirishnomalar"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full flex items-center justify-center text-white font-bold"
                  style={{ background: '#FF4D5E', fontSize: '9px' }}>
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Security Score */}
            <button
              onClick={() => { setSecurityOpen(true); setProfileOpen(false); }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl transition-all duration-200"
              style={{ background: 'rgba(0, 255, 157, 0.06)', border: '1px solid rgba(0, 255, 157, 0.2)' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0, 255, 157, 0.12)'; e.currentTarget.style.borderColor = 'rgba(0, 255, 157, 0.35)'; e.currentTarget.style.boxShadow = '0 0 12px rgba(0,255,157,0.15)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0, 255, 157, 0.06)'; e.currentTarget.style.borderColor = 'rgba(0, 255, 157, 0.2)'; e.currentTarget.style.boxShadow = 'none'; }}
              title="Xavfsizlik markazi"
            >
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#00FF9D' }} />
              <span className="text-sm font-bold font-mono" style={{ color: '#00FF9D' }}>78</span>
              <span className="text-xs hidden lg:block" style={{ color: '#6E8399' }}>Xavfsizlik</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#6E8399" strokeWidth="2">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            {/* User Avatar */}
            <div ref={profileRef} className="relative">
              <button
                onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
                className="flex items-center gap-2 p-1.5 rounded-xl transition-all duration-200"
                style={{ background: profileOpen ? 'rgba(31, 214, 255, 0.08)' : 'transparent' }}
                onMouseEnter={e => { if (!profileOpen) e.currentTarget.style.background = 'rgba(31, 214, 255, 0.08)'; }}
                onMouseLeave={e => { if (!profileOpen) e.currentTarget.style.background = 'transparent'; }}
                title="Profil"
              >
                <div className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm" style={{ background: 'linear-gradient(135deg, #1FD6FF 0%, #00FF9D 100%)', color: '#030712' }}>
                  A
                </div>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#6E8399" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              <ProfileDropdown
                isOpen={profileOpen}
                onClose={() => setProfileOpen(false)}
                onOpenSessions={() => setSessionsOpen(true)}
              />
            </div>
          </div>

          {/* Mobile: compact actions */}
          <div className="flex md:hidden items-center gap-1.5">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 rounded-xl transition-all duration-200"
              style={{ color: '#6E8399' }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
            </button>
            <button
              onClick={() => setNotifOpen(!notifOpen)}
              className="relative p-2 rounded-xl transition-all duration-200"
              style={{ color: '#6E8399' }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full" style={{ background: '#FF4D5E' }} />
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl transition-all duration-200"
              style={{ color: '#9BB5C9' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {mobileMenuOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M3 12h18M3 6h18M3 18h18" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div
            className="md:hidden absolute top-16 left-0 right-0 border-b p-4 space-y-1"
            style={{
              background: 'rgba(7, 17, 31, 0.98)',
              backdropFilter: 'blur(20px)',
              borderColor: 'rgba(31, 214, 255, 0.08)',
            }}
          >
            {[
              { label: 'Bosh sahifa', href: '/security-dashboard' },
              { label: 'Himoya', href: '/call-protection' },
              { label: 'AI Yordamchi', href: '/ai-assistant' },
              { label: 'Bloklangan', href: '/blocked-numbers' },
              { label: "Ta'lim", href: '/education' },
            ]?.map((item) => (
              <Link
                key={item?.href}
                href={item?.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
                style={{ color: '#9BB5C9' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(31, 214, 255, 0.06)'; e.currentTarget.style.color = '#E2EAF0'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#9BB5C9'; }}
              >
                {item?.label}
              </Link>
            ))}
            <div className="pt-2 border-t" style={{ borderColor: 'rgba(31, 214, 255, 0.06)' }}>
              <button
                onClick={() => { setMobileMenuOpen(false); setSecurityOpen(true); }}
                className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors text-left"
                style={{ color: '#00FF9D' }}
              >
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#00FF9D' }} />
                Xavfsizlik markazi · 78
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Modals & Drawers */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <NotificationDrawer isOpen={notifOpen} onClose={() => setNotifOpen(false)} />
      <SecurityCenter isOpen={securityOpen} onClose={() => setSecurityOpen(false)} />
      <ActiveSessions isOpen={sessionsOpen} onClose={() => setSessionsOpen(false)} />
    </>
  );
}