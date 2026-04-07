'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useNavStore } from '@/store/useNavStore';

const navItems = [
  { label: 'Bosh sahifa', href: '/security-dashboard', icon: '⊞' },
  { label: 'Himoya', href: '/call-protection', icon: '🛡' },
  { label: 'AI Yordamchi', href: '/ai-assistant', icon: '🤖' },
  { label: 'Bloklangan', href: '/blocked-numbers', icon: '🚫' },
  { label: "Ta\'lim", href: '/education', icon: '📚' },
  { label: 'Deepfake Laboratoriyasi', href: '/deepfake-lab', icon: '🔬' },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { openSecuritySettings } = useNavStore();

  return (
    <aside
      className={`hidden lg:flex fixed left-0 top-16 bottom-0 flex-col transition-all duration-300 z-40 ${collapsed ? 'w-16' : 'w-64'}`}
      style={{
        background: 'rgba(7, 17, 31, 0.9)',
        backdropFilter: 'blur(20px)',
        borderRight: '1px solid rgba(31, 214, 255, 0.08)',
      }}
    >
      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex items-center justify-center p-4 transition-colors border-b"
        style={{ borderColor: 'rgba(31, 214, 255, 0.06)', color: '#6E8399' }}
        onMouseEnter={(e) => { e.currentTarget.style.color = '#1FD6FF'; }}
        onMouseLeave={(e) => { e.currentTarget.style.color = '#6E8399'; }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {collapsed ? <path d="M9 18l6-6-6-6" /> : <path d="M15 18l-6-6 6-6" />}
        </svg>
      </button>

      {/* Nav Items */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems?.map((item) => {
          const isActive = pathname === item?.href;
          return (
            <Link
              key={`nav-${item?.href}`}
              href={item?.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200"
              style={{
                background: isActive ? 'rgba(31, 214, 255, 0.1)' : 'transparent',
                border: `1px solid ${isActive ? 'rgba(31, 214, 255, 0.25)' : 'transparent'}`,
                color: isActive ? '#1FD6FF' : '#6E8399',
                boxShadow: isActive ? '0 0 20px rgba(31, 214, 255, 0.1)' : 'none',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'rgba(31, 214, 255, 0.05)';
                  e.currentTarget.style.color = '#9BB5C9';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = '#6E8399';
                }
              }}
              title={collapsed ? item?.label : undefined}
            >
              <span className="text-lg flex-shrink-0">{item?.icon}</span>
              {!collapsed && (
                <span className="text-sm font-medium">{item?.label}</span>
              )}
              {!collapsed && isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full" style={{ background: '#1FD6FF' }} />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="p-3 border-t" style={{ borderColor: 'rgba(31, 214, 255, 0.06)' }}>
        {!collapsed && (
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl mb-2" style={{ background: 'rgba(0, 255, 157, 0.06)', border: '1px solid rgba(0, 255, 157, 0.15)' }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#00FF9D' }} />
            <span className="text-xs font-medium" style={{ color: '#00FF9D' }}>Himoya faol</span>
          </div>
        )}
        <button
          onClick={openSecuritySettings}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 mb-1"
          style={{ color: '#6E8399' }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(31, 214, 255, 0.05)'; e.currentTarget.style.color = '#1FD6FF'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#6E8399'; }}
          title={collapsed ? 'Xavfsizlik sozlamalari' : undefined}
        >
          <span className="text-lg">🔐</span>
          {!collapsed && <span className="text-sm font-medium">Xavfsizlik</span>}
        </button>
        <Link
          href="/sign-up-login-screen"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200"
          style={{ color: '#6E8399' }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(31, 214, 255, 0.05)'; e.currentTarget.style.color = '#9BB5C9'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#6E8399'; }}
          title={collapsed ? 'Sozlamalar' : undefined}
        >
          <span className="text-lg">⚙</span>
          {!collapsed && <span className="text-sm font-medium">Sozlamalar</span>}
        </Link>
      </div>
    </aside>
  );
}