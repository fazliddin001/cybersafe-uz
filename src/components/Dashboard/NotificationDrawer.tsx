'use client';
import React, { useState } from 'react';

interface Notification {
  id: string;
  type: 'threat' | 'system' | 'ai' | 'block';
  title: string;
  body: string;
  time: string;
  read: boolean;
}

const initialNotifications: Notification[] = [
  { id: '1', type: 'threat', title: 'Yangi tahdid aniqlandi', body: '+998 71 200 00 00 — bank nomidan shubhali qo\'ng\'iroq', time: '2 daqiqa oldin', read: false },
  { id: '2', type: 'block', title: 'Raqam bloklandi', body: '+998 90 555 12 34 muvaffaqiyatli bloklandi', time: '15 daqiqa oldin', read: false },
  { id: '3', type: 'ai', title: 'AI tavsiya yangilandi', body: 'Xavfsizlik ballingiz 78 dan 82 ga ko\'tarildi', time: '1 soat oldin', read: false },
  { id: '4', type: 'system', title: 'OTP tekshiruvi', body: 'Yangi qurilmadan kirish urinishi qayd etildi', time: '3 soat oldin', read: true },
  { id: '5', type: 'threat', title: 'Shubhali sessiya', body: 'Noma\'lum IP manzildan kirish urinishi bloklandi', time: '5 soat oldin', read: true },
  { id: '6', type: 'system', title: 'Tizim holati', body: 'Barcha himoya modullari faol va ishlayapti', time: 'Kecha', read: true },
];

const typeConfig = {
  threat: { color: '#FF4D5E', bg: 'rgba(255, 77, 94, 0.1)', label: 'Xavf', icon: '⚠️' },
  block: { color: '#1FD6FF', bg: 'rgba(31, 214, 255, 0.1)', label: 'Blok', icon: '🚫' },
  ai: { color: '#00FF9D', bg: 'rgba(0, 255, 157, 0.1)', label: 'AI', icon: '🤖' },
  system: { color: '#9BB5C9', bg: 'rgba(155, 181, 201, 0.1)', label: 'Tizim', icon: '⚙️' },
};

type FilterType = 'all' | 'threat' | 'system' | 'ai' | 'block';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NotificationDrawer({ isOpen, onClose }: NotificationDrawerProps) {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [filter, setFilter] = useState<FilterType>('all');

  const filtered = filter === 'all' ? notifications : notifications.filter(n => n.type === filter);
  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const clearAll = () => setNotifications([]);
  const markRead = (id: string) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-[150]" onClick={onClose} />

      {/* Drawer */}
      <div
        className="fixed top-16 right-0 bottom-0 z-[160] w-full max-w-sm flex flex-col"
        style={{
          background: 'rgba(7, 17, 31, 0.98)',
          backdropFilter: 'blur(20px)',
          borderLeft: '1px solid rgba(31, 214, 255, 0.12)',
          boxShadow: '-20px 0 60px rgba(0,0,0,0.4)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: 'rgba(31, 214, 255, 0.08)' }}>
          <div className="flex items-center gap-2.5">
            <span className="text-base font-bold" style={{ color: '#E2EAF0' }}>Bildirishnomalar</span>
            {unreadCount > 0 && (
              <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: '#FF4D5E', color: '#fff' }}>{unreadCount}</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <button onClick={markAllRead} className="text-xs px-2.5 py-1 rounded-lg transition-colors" style={{ color: '#1FD6FF', background: 'rgba(31, 214, 255, 0.08)' }}>
                Barchasini o'qi
              </button>
            )}
            <button onClick={clearAll} className="text-xs px-2.5 py-1 rounded-lg transition-colors" style={{ color: '#6E8399', background: 'rgba(110, 131, 153, 0.08)' }}>
              Tozalash
            </button>
            <button onClick={onClose} className="p-1.5 rounded-lg transition-colors" style={{ color: '#6E8399' }}
              onMouseEnter={e => { e.currentTarget.style.color = '#E2EAF0'; }}
              onMouseLeave={e => { e.currentTarget.style.color = '#6E8399'; }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-1.5 px-4 py-3 border-b overflow-x-auto" style={{ borderColor: 'rgba(31, 214, 255, 0.06)' }}>
          {(['all', 'threat', 'block', 'ai', 'system'] as FilterType[]).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all"
              style={{
                background: filter === f ? 'rgba(31, 214, 255, 0.15)' : 'rgba(31, 214, 255, 0.04)',
                color: filter === f ? '#1FD6FF' : '#6E8399',
                border: `1px solid ${filter === f ? 'rgba(31, 214, 255, 0.3)' : 'transparent'}`,
              }}
            >
              {f === 'all' ? 'Barchasi' : f === 'threat' ? 'Xavf' : f === 'block' ? 'Blok' : f === 'ai' ? 'AI' : 'Tizim'}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 gap-2">
              <span className="text-3xl">🔔</span>
              <span className="text-sm" style={{ color: '#6E8399' }}>Bildirishnomalar yo'q</span>
            </div>
          ) : (
            filtered.map(notif => {
              const cfg = typeConfig[notif.type];
              return (
                <div
                  key={notif.id}
                  onClick={() => markRead(notif.id)}
                  className="flex gap-3 px-4 py-3.5 border-b cursor-pointer transition-all"
                  style={{
                    borderColor: 'rgba(31, 214, 255, 0.04)',
                    background: notif.read ? 'transparent' : 'rgba(31, 214, 255, 0.03)',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(31, 214, 255, 0.05)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = notif.read ? 'transparent' : 'rgba(31, 214, 255, 0.03)'; }}
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-base" style={{ background: cfg.bg }}>
                    {cfg.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-semibold leading-tight" style={{ color: notif.read ? '#9BB5C9' : '#E2EAF0' }}>{notif.title}</span>
                      {!notif.read && <span className="w-2 h-2 rounded-full flex-shrink-0 mt-1" style={{ background: cfg.color }} />}
                    </div>
                    <p className="text-xs mt-0.5 leading-relaxed" style={{ color: '#6E8399' }}>{notif.body}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: cfg.bg, color: cfg.color }}>{cfg.label}</span>
                      <span className="text-xs" style={{ color: '#4A6070' }}>{notif.time}</span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </>
  );
}
