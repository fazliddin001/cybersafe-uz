'use client';
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import CyberSafeLogo from '@/components/ui/CyberSafeLogo';
import ProfileDropdown from '@/components/Dashboard/ProfileDropdown';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';

interface AppTopbarProps {
  onOpenSearch: () => void;
  onOpenNotifications: () => void;
  onOpenSecurity: () => void;
  onOpenProfile: () => void;
  onOpenSessions: () => void;
  onCloseProfile: () => void;
  notifOpen: boolean;
  profileOpen: boolean;
  securityOpen: boolean;
}

const unreadCount = 3;

export default function AppTopbar({
  onOpenSearch,
  onOpenNotifications,
  onOpenSecurity,
  onOpenProfile,
  onOpenSessions,
  onCloseProfile,
  notifOpen,
  profileOpen,
}: AppTopbarProps) {
  const profileRef = useRef<HTMLDivElement>(null);
  const { isOnline } = useOnlineStatus();

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        onOpenSearch();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onOpenSearch]);

  return (
    <>
      {/* Offline Banner */}
      {!isOnline && (
        <div
          className="fixed top-0 left-0 right-0 z-[60] flex items-center justify-center gap-2 py-1.5 text-xs font-semibold"
          style={{ background: 'rgba(255, 200, 87, 0.15)', borderBottom: '1px solid rgba(255,200,87,0.3)', color: '#FFC857' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
          Oflayn rejim — ma&apos;lumotlar saqlandi
        </div>
      )}
      <header
        className="fixed left-0 right-0 z-50 h-16"
        style={{
          top: isOnline ? 0 : 28,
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
            {/* Online Status Indicator */}
            <div
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl"
              style={{
                background: isOnline ? 'rgba(0,255,157,0.05)' : 'rgba(255,200,87,0.05)',
                border: `1px solid ${isOnline ? 'rgba(0,255,157,0.15)' : 'rgba(255,200,87,0.2)'}`,
              }}
              title={isOnline ? 'Onlayn' : 'Oflayn rejim'}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: isOnline ? '#00FF9D' : '#FFC857',
                  boxShadow: isOnline ? '0 0 6px #00FF9D' : '0 0 6px #FFC857',
                  animation: 'pulse 2s ease-in-out infinite',
                }}
              />
              <span className="text-xs font-mono hidden lg:block" style={{ color: isOnline ? '#00FF9D' : '#FFC857' }}>
                {isOnline ? 'Onlayn' : 'Oflayn'}
              </span>
            </div>

            {/* Search */}
            <button
              onClick={onOpenSearch}
              className="flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-200"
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
              onClick={onOpenNotifications}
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
              onClick={onOpenSecurity}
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
                onClick={onOpenProfile}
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
                onClose={onCloseProfile}
                onOpenSessions={onOpenSessions}
              />
            </div>
          </div>

          {/* Mobile: compact actions */}
          <div className="flex md:hidden items-center gap-1.5">
            {/* Mobile Online Indicator */}
            <span
              className="w-2 h-2 rounded-full"
              style={{
                background: isOnline ? '#00FF9D' : '#FFC857',
                boxShadow: isOnline ? '0 0 6px #00FF9D' : '0 0 6px #FFC857',
              }}
              title={isOnline ? 'Onlayn' : 'Oflayn'}
            />
            <button
              onClick={onOpenSearch}
              className="p-2 rounded-xl transition-all duration-200"
              style={{ color: '#6E8399' }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
            </button>
            <button
              onClick={onOpenNotifications}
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
              onClick={onOpenSecurity}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl transition-all duration-200"
              style={{ background: 'rgba(0, 255, 157, 0.06)', border: '1px solid rgba(0, 255, 157, 0.2)' }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#00FF9D' }} />
              <span className="text-xs font-bold font-mono" style={{ color: '#00FF9D' }}>78</span>
            </button>
            <button
              onClick={onOpenProfile}
              className="p-1 rounded-xl transition-all duration-200"
            >
              <div className="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs" style={{ background: 'linear-gradient(135deg, #1FD6FF 0%, #00FF9D 100%)', color: '#030712' }}>
                A
              </div>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
