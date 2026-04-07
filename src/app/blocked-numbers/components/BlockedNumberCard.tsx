'use client';
import React from 'react';
import { toast } from 'sonner';

interface BlockedNumber {
  id: string;
  raqam: string;
  xavfDarajasi: 'Yuqori xavf' | "O'rtacha" | 'Past';
  scamTuri: string;
  bloklanganSana: string;
  urinishlarSoni: number;
  hisobotQilganlar: number;
}

interface BlockedNumberCardProps {
  number: BlockedNumber;
  onUnblock: (id: string) => void;
}

const riskConfig = {
  'Yuqori xavf': { color: '#FF4D5E', bg: 'rgba(255, 77, 94, 0.1)', border: 'rgba(255, 77, 94, 0.3)' },
  "O'rtacha": { color: '#FFC857', bg: 'rgba(255, 200, 87, 0.1)', border: 'rgba(255, 200, 87, 0.3)' },
  'Past': { color: '#00FF9D', bg: 'rgba(0, 255, 157, 0.1)', border: 'rgba(0, 255, 157, 0.3)' },
};

export default function BlockedNumberCard({ number, onUnblock }: BlockedNumberCardProps) {
  const cfg = riskConfig[number.xavfDarajasi];

  const handleUnblock = () => {
    toast.success('Raqam blokdan chiqarildi', { description: `${number.raqam} endi bloklanmagan` });
    onUnblock(number.id);
  };

  return (
    <div
      className="rounded-xl p-5 transition-all duration-300 group"
      style={{
        background: 'rgba(10, 22, 40, 0.7)',
        backdropFilter: 'blur(16px)',
        border: `1px solid ${cfg.border}`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = `0 8px 24px rgba(0,0,0,0.3), 0 0 20px ${cfg.color}15`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="space-y-1.5">
          <p className="font-mono text-base font-semibold" style={{ color: '#EAF6FF' }}>{number.raqam}</p>
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold" style={{ background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}` }}>
            {number.xavfDarajasi}
          </span>
        </div>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={cfg.color} strokeWidth="2">
            <circle cx="12" cy="12" r="10" /><path d="m4.9 4.9 14.2 14.2" />
          </svg>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-2 pb-4 border-b" style={{ borderColor: 'rgba(31, 214, 255, 0.06)' }}>
        {[
          { label: 'Scam turi', value: number.scamTuri },
          { label: 'Bloklangan', value: number.bloklanganSana },
          { label: 'Urinishlar', value: `${number.urinishlarSoni} marta` },
          { label: 'Hisobotlar', value: `${number.hisobotQilganlar} kishi` },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between">
            <span className="text-xs" style={{ color: '#6E8399' }}>{item.label}</span>
            <span className="text-xs font-semibold" style={{ color: '#9BB5C9' }}>{item.value}</span>
          </div>
        ))}
      </div>

      {/* Unblock Button */}
      <button
        onClick={handleUnblock}
        className="w-full mt-4 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center justify-center gap-2 border"
        style={{ borderColor: 'rgba(255, 77, 94, 0.2)', color: '#FF4D5E', background: 'rgba(255, 77, 94, 0.04)' }}
        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255, 77, 94, 0.1)'; e.currentTarget.style.borderColor = 'rgba(255, 77, 94, 0.4)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255, 77, 94, 0.04)'; e.currentTarget.style.borderColor = 'rgba(255, 77, 94, 0.2)'; }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 9.9-1" />
        </svg>
        Blokdan Chiqarish
      </button>
    </div>
  );
}