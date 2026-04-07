'use client';
import React, { useEffect, useState } from 'react';

interface SystemService {
  name: string;
  status: 'online' | 'degraded' | 'offline';
  latency: number;
  uptime: string;
}

const initialServices: SystemService[] = [
  { name: 'AI Tahlil Tizimi', status: 'online', latency: 12, uptime: '99.98%' },
  { name: 'Tahdid Ma\'lumotlar Bazasi', status: 'online', latency: 8, uptime: '99.99%' },
  { name: 'Real Vaqtli Monitor', status: 'online', latency: 23, uptime: '99.95%' },
  { name: 'Bank Konnektörlari', status: 'degraded', latency: 145, uptime: '97.2%' },
  { name: 'OTP Xizmati', status: 'online', latency: 31, uptime: '99.97%' },
  { name: 'Bildirishnoma Tizimi', status: 'online', latency: 18, uptime: '99.96%' },
];

const statusConfig = {
  online: { color: '#00FF9D', label: 'Ishlayapti', bg: 'rgba(0,255,157,0.1)', border: 'rgba(0,255,157,0.25)' },
  degraded: { color: '#FFC857', label: 'Sekinlashgan', bg: 'rgba(255,200,87,0.1)', border: 'rgba(255,200,87,0.25)' },
  offline: { color: '#FF4D5E', label: 'Ishlamayapti', bg: 'rgba(255,77,94,0.1)', border: 'rgba(255,77,94,0.25)' },
};

export default function SystemStatus() {
  const [services, setServices] = useState<SystemService[]>(initialServices);
  const [lastUpdated, setLastUpdated] = useState('Hozir');

  useEffect(() => {
    const interval = setInterval(() => {
      setServices((prev) =>
        prev.map((s) => ({
          ...s,
          latency: s.status === 'online'
            ? Math.max(5, s.latency + Math.floor((Math.random() - 0.5) * 6))
            : s.latency,
        }))
      );
      setLastUpdated('Hozir yangilandi');
      setTimeout(() => setLastUpdated('Hozir'), 2000);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const onlineCount = services.filter((s) => s.status === 'online').length;
  const overallStatus = onlineCount === services.length ? 'online' : onlineCount >= services.length - 1 ? 'degraded' : 'offline';

  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: 'rgba(10,22,40,0.7)', border: '1px solid rgba(31,214,255,0.1)' }}>
      {/* Header */}
      <div className="p-5 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(31,214,255,0.08)' }}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(31,214,255,0.1)', border: '1px solid rgba(31,214,255,0.2)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="2">
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-semibold" style={{ color: '#EAF6FF' }}>Tizim Holati</h3>
            <p className="text-xs" style={{ color: '#6E8399' }}>{lastUpdated}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: statusConfig[overallStatus].bg, border: `1px solid ${statusConfig[overallStatus].border}` }}>
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: statusConfig[overallStatus].color }} />
          <span className="text-xs font-semibold" style={{ color: statusConfig[overallStatus].color }}>
            {onlineCount}/{services.length} Xizmat
          </span>
        </div>
      </div>

      {/* Services List */}
      <div className="p-4 space-y-2">
        {services.map((service, i) => (
          <div
            key={i}
            className="flex items-center justify-between p-3 rounded-xl transition-all duration-200"
            style={{ background: 'rgba(31,214,255,0.02)', border: '1px solid rgba(31,214,255,0.06)' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(31,214,255,0.05)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(31,214,255,0.02)'; }}
          >
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: statusConfig[service.status].color, boxShadow: `0 0 6px ${statusConfig[service.status].color}60` }} />
              <span className="text-xs font-medium" style={{ color: '#9BB5C9' }}>{service.name}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs font-mono" style={{ color: service.latency > 100 ? '#FFC857' : '#6E8399' }}>
                {service.latency}ms
              </span>
              <span className="text-xs" style={{ color: '#6E8399' }}>{service.uptime}</span>
              <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: statusConfig[service.status].bg, color: statusConfig[service.status].color, border: `1px solid ${statusConfig[service.status].border}` }}>
                {statusConfig[service.status].label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
