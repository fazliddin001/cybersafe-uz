'use client';
import React from 'react';

const threatDetails = [
  { label: "Qo\'ng\'iroq Kelib Chiqishi", value: "Toshkent, O'zbekiston", icon: '📍' },
  { label: 'Urinishlar Soni', value: '247 marta', icon: '🔄' },
  { label: 'Hisobot Qilgan Foydalanuvchilar', value: '189 kishi', icon: '👥' },
  { label: 'Scam Turi', value: 'Soxta bank xodimi', icon: '⚠' },
  { label: "Ma\'lum Scam Pattern", value: 'Ha, mos keladi', icon: '✓' },
  { label: 'Oxirgi Faollik', value: '10 daqiqa oldin', icon: '🕐' },
];

export default function ThreatDetailsCard() {
  return (
    <div
      className="rounded-xl p-6"
      style={{
        background: 'rgba(10, 22, 40, 0.7)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(31, 214, 255, 0.1)',
      }}
    >
      <div className="flex items-center gap-2 mb-5">
        <span className="text-lg">🔍</span>
        <h3 className="text-base font-semibold" style={{ color: '#EAF6FF' }}>Tahdid Tafsilotlari</h3>
      </div>
      <div className="space-y-2">
        {threatDetails?.map((detail, index) => (
          <div
            key={`detail-${index}`}
            className="flex items-center justify-between p-3 rounded-lg transition-all duration-200"
            style={{ background: 'rgba(31, 214, 255, 0.03)', border: '1px solid rgba(31, 214, 255, 0.06)' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(31, 214, 255, 0.06)'; e.currentTarget.style.borderColor = 'rgba(31, 214, 255, 0.15)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(31, 214, 255, 0.03)'; e.currentTarget.style.borderColor = 'rgba(31, 214, 255, 0.06)'; }}
          >
            <div className="flex items-center gap-2.5">
              <span className="text-base">{detail?.icon}</span>
              <span className="text-xs" style={{ color: '#6E8399' }}>{detail?.label}</span>
            </div>
            <span className="text-xs font-semibold" style={{ color: '#EAF6FF' }}>{detail?.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}