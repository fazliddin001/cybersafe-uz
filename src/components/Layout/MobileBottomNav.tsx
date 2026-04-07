'use client';
import React, { useCallback, useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { useNavStore } from '@/store/useNavStore';

// ─── SVG Icons ────────────────────────────────────────────────────────────────

const HomeIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#1FD6FF' : '#4A6070'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill={active ? 'rgba(31,214,255,0.15)' : 'none'} />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const ShieldIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#00FF9D' : '#4A6070'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill={active ? 'rgba(0,255,157,0.15)' : 'none'} />
    <path d="M9 12l2 2 4-4" stroke={active ? '#00FF9D' : '#4A6070'} strokeWidth="1.8" />
  </svg>
);

const LiveIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#FF4D5E' : '#4A6070'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="2.5" fill={active ? '#FF4D5E' : '#4A6070'} />
    <path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14" />
  </svg>
);

const AIIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#A78BFA' : '#4A6070'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2" fill={active ? 'rgba(167,139,250,0.12)' : 'none'} />
    <path d="M8 21h8M12 17v4" />
    <path d="M7 8h2m4 0h2M7 11h10" stroke={active ? '#A78BFA' : '#4A6070'} strokeWidth="1.5" />
  </svg>
);

const MoreIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#1FD6FF' : '#4A6070'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="5" r="1.5" fill={active ? '#1FD6FF' : '#4A6070'} />
    <circle cx="12" cy="12" r="1.5" fill={active ? '#1FD6FF' : '#4A6070'} />
    <circle cx="12" cy="19" r="1.5" fill={active ? '#1FD6FF' : '#4A6070'} />
  </svg>
);

// ─── Tab Config ───────────────────────────────────────────────────────────────

const TABS = [
  {
    id: 'bosh' as const,
    label: 'Bosh',
    href: '/security-dashboard',
    icon: HomeIcon,
    activeColor: '#1FD6FF',
    glowColor: 'rgba(31,214,255,0.5)',
  },
  {
    id: 'himoya' as const,
    label: 'Himoya',
    href: '/call-protection',
    icon: ShieldIcon,
    activeColor: '#00FF9D',
    glowColor: 'rgba(0,255,157,0.5)',
  },
  {
    id: 'live' as const,
    label: 'Live',
    href: '/live',
    icon: LiveIcon,
    activeColor: '#FF4D5E',
    glowColor: 'rgba(255,77,94,0.5)',
    isLive: true,
  },
  {
    id: 'ai' as const,
    label: 'AI',
    href: '/ai-assistant',
    icon: AIIcon,
    activeColor: '#A78BFA',
    glowColor: 'rgba(167,139,250,0.5)',
  },
  {
    id: 'more' as const,
    label: "Ko'proq",
    href: null,
    icon: MoreIcon,
    activeColor: '#1FD6FF',
    glowColor: 'rgba(31,214,255,0.5)',
  },
] as const;

type TabId = (typeof TABS)[number]['id'];

// ─── More Menu Items ───────────────────────────────────────────────────────────

const MORE_ITEMS = [
  {
    id: 'blocked',
    label: 'Bloklangan',
    href: '/blocked-numbers',
    action: null,
    color: '#FF4D5E',
    bg: 'rgba(255,77,94,0.08)',
    border: 'rgba(255,77,94,0.22)',
    glow: 'rgba(255,77,94,0.3)',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF4D5E" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
      </svg>
    ),
  },
  {
    id: 'education',
    label: "Ta\'lim",
    href: '/education',
    action: null,
    color: '#1FD6FF',
    bg: 'rgba(31,214,255,0.08)',
    border: 'rgba(31,214,255,0.22)',
    glow: 'rgba(31,214,255,0.3)',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="1.8" strokeLinecap="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    id: 'notifications',
    label: 'Bildirishnomalar',
    href: null,
    action: 'notifications' as const,
    color: '#FFB800',
    bg: 'rgba(255,184,0,0.08)',
    border: 'rgba(255,184,0,0.22)',
    glow: 'rgba(255,184,0,0.3)',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFB800" strokeWidth="1.8" strokeLinecap="round">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
    ),
  },
  {
    id: 'profile',
    label: 'Profil',
    href: null,
    action: 'profile' as const,
    color: '#00FF9D',
    bg: 'rgba(0,255,157,0.08)',
    border: 'rgba(0,255,157,0.22)',
    glow: 'rgba(0,255,157,0.3)',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00FF9D" strokeWidth="1.8" strokeLinecap="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    id: 'security',
    label: 'Xavfsizlik markazi',
    href: null,
    action: 'security' as const,
    color: '#00FF9D',
    bg: 'rgba(0,255,157,0.06)',
    border: 'rgba(0,255,157,0.2)',
    glow: 'rgba(0,255,157,0.28)',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00FF9D" strokeWidth="1.8" strokeLinecap="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 'sessions',
    label: 'Faol sessiyalar',
    href: null,
    action: 'sessions' as const,
    color: '#A78BFA',
    bg: 'rgba(167,139,250,0.08)',
    border: 'rgba(167,139,250,0.22)',
    glow: 'rgba(167,139,250,0.3)',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="1.8" strokeLinecap="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
  {
    id: 'settings',
    label: 'Sozlamalar',
    href: null,
    action: 'settings' as const,
    color: '#9BB5C9',
    bg: 'rgba(155,181,201,0.08)',
    border: 'rgba(155,181,201,0.18)',
    glow: 'rgba(155,181,201,0.25)',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9BB5C9" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
];

type MoreAction = 'notifications' | 'profile' | 'security' | 'sessions' | 'settings';

// ─── MoreMenuSheet ─────────────────────────────────────────────────────────────

interface MoreMenuSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onAction: (action: MoreAction) => void;
  onNavigate: (href: string) => void;
}

function MoreMenuSheet({ isOpen, onClose, onAction, onNavigate }: MoreMenuSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const dragY = useMotionValue(0);
  const sheetOpacity = useTransform(dragY, [0, 200], [1, 0.4]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleDragEnd = useCallback(
    (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (info.offset.y > 80 || info.velocity.y > 400) {
        onClose();
      }
      dragY.set(0);
    },
    [onClose, dragY]
  );

  const handleItem = useCallback(
    (item: (typeof MORE_ITEMS)[number]) => {
      onClose();
      if (item.href) {
        onNavigate(item.href);
      } else if (item.action) {
        onAction(item.action);
      }
    },
    [onClose, onAction, onNavigate]
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="lg:hidden fixed inset-0 z-[60]"
            style={{ background: 'rgba(3,7,18,0.8)', backdropFilter: 'blur(4px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={sheetRef}
            className="lg:hidden fixed bottom-0 left-0 right-0 z-[70] rounded-t-3xl"
            style={{
              background: 'linear-gradient(180deg, rgba(10,22,42,0.99) 0%, rgba(7,17,31,0.99) 100%)',
              border: '1px solid rgba(31,214,255,0.16)',
              borderBottom: 'none',
              boxShadow: '0 -32px 80px rgba(0,0,0,0.75), 0 -1px 0 rgba(31,214,255,0.1), inset 0 1px 0 rgba(31,214,255,0.08)',
              opacity: sheetOpacity,
              y: dragY,
            }}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 38, mass: 0.85 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 300 }}
            dragElastic={{ top: 0, bottom: 0.4 }}
            onDragEnd={handleDragEnd}
            role="dialog"
            aria-modal="true"
            aria-label="Ko'proq menyu"
          >
            <div
              className="absolute top-0 left-8 right-8 h-px pointer-events-none"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(31,214,255,0.5), rgba(0,255,157,0.3), rgba(31,214,255,0.5), transparent)' }}
            />
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(31,214,255,0.05) 0%, transparent 65%)' }}
            />
            <div className="flex justify-center pt-3 pb-1 cursor-grab active:cursor-grabbing">
              <motion.div
                className="w-12 h-1 rounded-full"
                style={{ background: 'rgba(31,214,255,0.3)' }}
                whileHover={{ scaleX: 1.2, background: 'rgba(31,214,255,0.5)' }}
                whileTap={{ scaleX: 1.4 }}
                transition={{ duration: 0.15 }}
              />
            </div>
            <div
              className="flex items-center justify-between px-5 py-3"
              style={{ borderBottom: '1px solid rgba(31,214,255,0.08)' }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center"
                  style={{
                    background: 'rgba(31,214,255,0.1)',
                    border: '1px solid rgba(31,214,255,0.22)',
                    boxShadow: '0 0 12px rgba(31,214,255,0.15), inset 0 1px 0 rgba(255,255,255,0.06)',
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="2">
                    <circle cx="5" cy="12" r="1.5" fill="#1FD6FF" />
                    <circle cx="12" cy="12" r="1.5" fill="#1FD6FF" />
                    <circle cx="19" cy="12" r="1.5" fill="#1FD6FF" />
                  </svg>
                </div>
                <span className="font-bold text-sm tracking-wide" style={{ color: '#E2EAF0' }}>
                  Ko&apos;proq
                </span>
              </div>
              <motion.button
                onClick={onClose}
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{
                  background: 'rgba(31,214,255,0.06)',
                  border: '1px solid rgba(31,214,255,0.12)',
                  color: '#6E8399',
                }}
                whileTap={{ scale: 0.88 }}
                whileHover={{ background: 'rgba(31,214,255,0.12)', color: '#E2EAF0' }}
                aria-label="Yopish"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </motion.button>
            </div>
            <div className="grid grid-cols-4 gap-2.5 p-4 pb-6">
              {MORE_ITEMS.map((item, i) => (
                <motion.button
                  key={item.id}
                  onClick={() => handleItem(item)}
                  className="flex flex-col items-center gap-2 p-3 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50"
                  style={{
                    background: item.bg,
                    border: `1px solid ${item.border}`,
                    boxShadow: `0 2px 8px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.04)`,
                  }}
                  initial={{ opacity: 0, y: 20, scale: 0.88 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.05 + i * 0.04, type: 'spring', stiffness: 400, damping: 28 }}
                  whileTap={{ scale: 0.91, y: 1 }}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: `0 6px 24px ${item.glow}, 0 2px 8px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)`,
                    borderColor: item.color,
                  }}
                  aria-label={item.label}
                >
                  <motion.div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                      background: `linear-gradient(145deg, ${item.bg} 0%, rgba(7,17,31,0.9) 100%)`,
                      border: `1px solid ${item.border}`,
                      boxShadow: `0 4px 12px rgba(0,0,0,0.4), 0 1px 0 rgba(255,255,255,0.05) inset, 0 -1px 0 rgba(0,0,0,0.3) inset`,
                    }}
                    whileTap={{ scale: 0.9, y: 1 }}
                  >
                    {item.icon}
                  </motion.div>
                  <span
                    className="text-center font-semibold leading-tight"
                    style={{ color: item.color, fontSize: '9px', letterSpacing: '0.01em' }}
                  >
                    {item.label}
                  </span>
                </motion.button>
              ))}
            </div>
            <div className="h-safe-area-inset-bottom" style={{ paddingBottom: 'env(safe-area-inset-bottom, 8px)' }} />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Left Drawer Nav ───────────────────────────────────────────────────────────

interface LeftDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: TabId;
  onTabClick: (tab: (typeof TABS)[number]) => void;
}

function LeftDrawerNav({ isOpen, onClose, activeTab, onTabClick }: LeftDrawerProps) {
  // ESC key close
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  // Body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="lg:hidden fixed inset-0 z-[55]"
            style={{ background: 'rgba(3,7,18,0.75)', backdropFilter: 'blur(6px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            className="lg:hidden fixed top-0 left-0 bottom-0 z-[65] flex flex-col"
            style={{
              width: '220px',
              background: 'linear-gradient(180deg, rgba(8,18,36,0.98) 0%, rgba(5,12,26,0.99) 100%)',
              backdropFilter: 'blur(32px)',
              WebkitBackdropFilter: 'blur(32px)',
              borderRight: '1px solid rgba(31,214,255,0.18)',
              boxShadow: '4px 0 40px rgba(0,0,0,0.7), 1px 0 0 rgba(31,214,255,0.08), inset -1px 0 0 rgba(255,255,255,0.03)',
            }}
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 36, mass: 0.9 }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigatsiya menyusi"
          >
            <div
              className="absolute top-0 right-0 bottom-0 w-px pointer-events-none"
              style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(31,214,255,0.5) 30%, rgba(0,255,157,0.25) 70%, transparent 100%)' }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse 80% 40% at 0% 50%, rgba(31,214,255,0.06) 0%, transparent 70%)' }}
            />
            <div
              className="flex items-center justify-between px-4 py-4"
              style={{ borderBottom: '1px solid rgba(31,214,255,0.1)' }}
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{
                    background: 'rgba(31,214,255,0.12)',
                    border: '1px solid rgba(31,214,255,0.25)',
                    boxShadow: '0 0 12px rgba(31,214,255,0.2)',
                  }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="#1FD6FF" stroke="none">
                    <path d="M13 2L4.09 12.96A1 1 0 0 0 5 14.5h6.5L11 22l8.91-10.96A1 1 0 0 0 19 9.5H12.5L13 2z" />
                  </svg>
                </div>
                <span className="text-xs font-bold tracking-widest uppercase" style={{ color: '#1FD6FF', letterSpacing: '0.12em' }}>
                  CyberSafe
                </span>
              </div>
              <motion.button
                onClick={onClose}
                className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{
                  background: 'rgba(31,214,255,0.06)',
                  border: '1px solid rgba(31,214,255,0.12)',
                  color: '#6E8399',
                }}
                whileTap={{ scale: 0.88 }}
                whileHover={{ background: 'rgba(31,214,255,0.14)', color: '#E2EAF0' }}
                aria-label="Yopish"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </motion.button>
            </div>
            <nav className="flex-1 flex flex-col gap-1 px-3 py-4">
              {TABS.map((tab, i) => {
                const TabIcon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <motion.button
                    key={tab.id}
                    onClick={() => onTabClick(tab)}
                    className="relative flex items-center gap-3 px-3 py-3 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50 w-full text-left"
                    style={{
                      background: isActive
                        ? `linear-gradient(135deg, rgba(31,214,255,0.12) 0%, rgba(0,255,157,0.06) 100%)`
                        : 'transparent',
                      border: isActive
                        ? `1px solid rgba(31,214,255,0.25)`
                        : '1px solid transparent',
                      boxShadow: isActive
                        ? `0 0 20px rgba(31,214,255,0.12), inset 0 1px 0 rgba(255,255,255,0.06)`
                        : 'none',
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 + i * 0.05, type: 'spring', stiffness: 400, damping: 28 }}
                    whileTap={{ scale: 0.96 }}
                    whileHover={
                      !isActive
                        ? {
                            background: 'rgba(31,214,255,0.06)',
                            borderColor: 'rgba(31,214,255,0.12)',
                          }
                        : {}
                    }
                    aria-label={tab.label}
                    aria-pressed={isActive}
                  >
                    {isActive && (
                      <motion.div
                        className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full"
                        style={{ background: tab.activeColor, boxShadow: `0 0 8px ${tab.glowColor}` }}
                        layoutId="activeLeftBar"
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      />
                    )}
                    <motion.div
                      className="relative flex-shrink-0"
                      animate={isActive ? { filter: `drop-shadow(0 0 8px ${tab.activeColor})` } : { filter: 'none' }}
                    >
                      <TabIcon active={isActive} />
                      {'isLive' in tab && tab.isLive && (
                        <motion.span
                          className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full"
                          style={{ background: '#FF4D5E', boxShadow: '0 0 8px rgba(255,77,94,0.9)' }}
                          animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                        />
                      )}
                    </motion.div>
                    <span
                      className="font-semibold text-sm"
                      style={{
                        color: isActive ? tab.activeColor : '#6E8399',
                        textShadow: isActive ? `0 0 12px ${tab.activeColor}` : 'none',
                      }}
                    >
                      {tab.label}
                    </span>
                  </motion.button>
                );
              })}
            </nav>
            <div
              className="px-4 py-3"
              style={{ borderTop: '1px solid rgba(31,214,255,0.08)' }}
            >
              <p className="text-center font-mono" style={{ color: '#2A3F52', fontSize: '9px', letterSpacing: '0.08em' }}>
                CYBERSAFE-UZ v2.0
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Floating Handle ───────────────────────────────────────────────────────────

function FloatingHandle({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      className="lg:hidden fixed left-0 z-[50] flex items-center justify-center"
      style={{
        top: '50%',
        transform: 'translateY(-50%)',
        width: '28px',
        height: '64px',
        background: 'linear-gradient(180deg, rgba(10,22,42,0.95) 0%, rgba(7,17,26,0.97) 100%)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderRadius: '0 12px 12px 0',
        border: '1px solid rgba(31,214,255,0.22)',
        borderLeft: 'none',
        boxShadow: '4px 0 24px rgba(0,0,0,0.5), 0 0 16px rgba(31,214,255,0.12)',
      }}
      initial={{ x: -28, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 280, damping: 28, delay: 0.1 }}
      whileTap={{ scale: 0.92 }}
      whileHover={{
        boxShadow: '4px 0 32px rgba(0,0,0,0.6), 0 0 24px rgba(31,214,255,0.25)',
        borderColor: 'rgba(31,214,255,0.4)',
      }}
      aria-label="Navigatsiyani ochish"
    >
      <motion.div
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg width="12" height="16" viewBox="0 0 24 24" fill="#1FD6FF" stroke="none">
          <path d="M13 2L4.09 12.96A1 1 0 0 0 5 14.5h6.5L11 22l8.91-10.96A1 1 0 0 0 19 9.5H12.5L13 2z" />
        </svg>
      </motion.div>
      <div
        className="absolute right-0 top-2 bottom-2 w-px rounded-full"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(31,214,255,0.6), transparent)' }}
      />
    </motion.button>
  );
}

// ─── MobileBottomNav (main export) ────────────────────────────────────────────

export default function MobileBottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  const {
    isMoreMenuOpen,
    isMobileNavOpen,
    openMoreMenu,
    closeMoreMenu,
    openMobileNav,
    closeMobileNav,
    openNotifications,
    openProfile,
    openSecurityCenter,
    openSessions,
    openSettings,
  } = useNavStore();

  // Auto-close drawer on route change
  useEffect(() => {
    closeMobileNav();
    closeMoreMenu();
  }, [pathname, closeMobileNav, closeMoreMenu]);

  const getActiveTab = useCallback((): TabId => {
    if (pathname === '/security-dashboard') return 'bosh';
    if (pathname === '/call-protection') return 'himoya';
    if (pathname === '/live') return 'live';
    if (pathname === '/ai-assistant') return 'ai';
    return 'bosh';
  }, [pathname]);

  const activeTab = isMoreMenuOpen ? 'more' : getActiveTab();

  const handleTabClick = useCallback(
    (tab: (typeof TABS)[number]) => {
      // Always close the drawer first
      closeMobileNav();

      if (tab.id === 'more') {
        openMoreMenu();
        return;
      }
      closeMoreMenu();
      if (tab.href) {
        router.push(tab.href);
      }
    },
    [router, openMoreMenu, closeMoreMenu, closeMobileNav]
  );

  const handleMoreAction = useCallback(
    (action: MoreAction) => {
      switch (action) {
        case 'notifications':
          openNotifications();
          break;
        case 'profile':
          openProfile();
          break;
        case 'security':
          openSecurityCenter();
          break;
        case 'sessions':
          openSessions();
          break;
        case 'settings':
          openSettings();
          break;
      }
    },
    [openNotifications, openProfile, openSecurityCenter, openSessions, openSettings]
  );

  const handleNavigate = useCallback(
    (href: string) => {
      router.push(href);
    },
    [router]
  );

  return (
    <>
      <AnimatePresence>
        {!isMobileNavOpen && (
          <FloatingHandle onClick={openMobileNav} />
        )}
      </AnimatePresence>

      {/* Left Drawer */}
      <LeftDrawerNav
        isOpen={isMobileNavOpen}
        onClose={closeMobileNav}
        activeTab={activeTab}
        onTabClick={handleTabClick}
      />

      {/* More Bottom Sheet */}
      <MoreMenuSheet
        isOpen={isMoreMenuOpen}
        onClose={closeMoreMenu}
        onAction={handleMoreAction}
        onNavigate={handleNavigate}
      />
    </>
  );
}
