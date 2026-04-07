'use client';
import React from 'react';
import { useRouter } from 'next/navigation';

const actions = [
  { label: 'AI Tekshirish', icon: '🤖', href: '/ai-assistant', color: '#1FD6FF', bg: 'rgba(31, 214, 255, 0.08)', border: 'rgba(31, 214, 255, 0.2)' },
  { label: 'Raqam Bloklash', icon: '🚫', href: '/blocked-numbers', color: '#FF4D5E', bg: 'rgba(255, 77, 94, 0.08)', border: 'rgba(255, 77, 94, 0.2)' },
  { label: 'Himoya Sozlamalari', icon: '🛡', href: '/call-protection', color: '#00FF9D', bg: 'rgba(0, 255, 157, 0.08)', border: 'rgba(0, 255, 157, 0.2)' },
  { label: 'Hisobot Qilish', icon: '🚩', href: '/call-protection', color: '#FFC857', bg: 'rgba(255, 200, 87, 0.08)', border: 'rgba(255, 200, 87, 0.2)' },
];

export default function QuickActions() {
  const router = useRouter();

  return (
    <div
      className="rounded-xl p-6"
      style={{
        background: 'rgba(10, 22, 40, 0.7)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(31, 214, 255, 0.1)',
      }}
    >
      <div className="mb-5">
        <h2 className="text-base font-semibold" style={{ color: '#EAF6FF' }}>Tez Amallar</h2>
        <p className="text-xs mt-0.5" style={{ color: '#6E8399' }}>Tez-tez ishlatiladigan funksiyalar</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {actions?.map((action, index) => (
          <button
            key={`action-${index}`}
            onClick={() => router?.push(action?.href)}
            className="flex flex-col items-center gap-3 p-4 rounded-xl transition-all duration-200 group"
            style={{ background: action?.bg, border: `1px solid ${action?.border}` }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = `0 8px 20px rgba(0,0,0,0.3), 0 0 20px ${action?.color}20`;
              e.currentTarget.style.borderColor = `${action?.color}50`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.borderColor = action?.border;
            }}
          >
            <span className="text-2xl">{action?.icon}</span>
            <span className="text-xs font-semibold text-center" style={{ color: action?.color }}>
              {action?.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}