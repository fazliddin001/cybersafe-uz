'use client';
import React, { useState } from 'react';

interface CallRecord {
  id: string;
  raqam: string;
  vaqt: string;
  xavfDarajasi: 'Yuqori' | "O'rtacha" | 'Past';
  scamTuri: string;
  holat: 'Bloklangan' | 'Ruxsat berilgan' | 'Kutilmoqda';
}

const mockCalls: CallRecord[] = [
  { id: 'call-001', raqam: '+998 90 123 45 67', vaqt: '10 daqiqa oldin', xavfDarajasi: 'Yuqori', scamTuri: 'Soxta bank xodimi', holat: 'Bloklangan' },
  { id: 'call-002', raqam: '+998 91 234 56 78', vaqt: '1 soat oldin', xavfDarajasi: "O'rtacha", scamTuri: 'Phishing urinishi', holat: 'Bloklangan' },
  { id: 'call-003', raqam: '+998 93 345 67 89', vaqt: '2 soat oldin', xavfDarajasi: 'Past', scamTuri: "Noma'lum raqam", holat: 'Ruxsat berilgan' },
  { id: 'call-004', raqam: '+998 94 456 78 90', vaqt: '3 soat oldin', xavfDarajasi: 'Yuqori', scamTuri: "Sovg'a firibgarligi", holat: 'Bloklangan' },
  { id: 'call-005', raqam: '+998 95 567 89 01', vaqt: '5 soat oldin', xavfDarajasi: "O'rtacha", scamTuri: 'Kredit taklifi', holat: 'Kutilmoqda' },
  { id: 'call-006', raqam: '+998 97 678 90 12', vaqt: '6 soat oldin', xavfDarajasi: 'Past', scamTuri: 'Xavfsiz', holat: 'Ruxsat berilgan' },
];

const riskConfig = {
  'Yuqori': { color: '#FF4D5E', bg: 'rgba(255, 77, 94, 0.1)', border: 'rgba(255, 77, 94, 0.3)' },
  "O'rtacha": { color: '#FFC857', bg: 'rgba(255, 200, 87, 0.1)', border: 'rgba(255, 200, 87, 0.3)' },
  'Past': { color: '#00FF9D', bg: 'rgba(0, 255, 157, 0.1)', border: 'rgba(0, 255, 157, 0.3)' },
};

const statusConfig = {
  'Bloklangan': { color: '#FF4D5E', bg: 'rgba(255, 77, 94, 0.1)', border: 'rgba(255, 77, 94, 0.3)' },
  'Ruxsat berilgan': { color: '#00FF9D', bg: 'rgba(0, 255, 157, 0.1)', border: 'rgba(0, 255, 157, 0.3)' },
  'Kutilmoqda': { color: '#FFC857', bg: 'rgba(255, 200, 87, 0.1)', border: 'rgba(255, 200, 87, 0.3)' },
};

export default function RecentCallsTable() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCalls = mockCalls.filter(call =>
    call.raqam.includes(searchQuery) ||
    call.scamTuri.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{
        background: 'rgba(10, 22, 40, 0.7)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(31, 214, 255, 0.1)',
      }}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 border-b" style={{ borderColor: 'rgba(31, 214, 255, 0.08)' }}>
        <div>
          <h2 className="text-base font-semibold" style={{ color: '#EAF6FF' }}>Oxirgi Qo'ng'iroqlar</h2>
          <p className="text-xs mt-0.5" style={{ color: '#6E8399' }}>Real vaqtli monitoring</p>
        </div>
        <div className="relative w-full sm:w-56">
          <div className="absolute left-3 top-1/2 -translate-y-1/2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6E8399" strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Qidirish..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg text-sm outline-none transition-all"
            style={{
              background: 'rgba(31, 214, 255, 0.04)',
              border: '1px solid rgba(31, 214, 255, 0.12)',
              color: '#EAF6FF',
            }}
            onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(31, 214, 255, 0.4)'; }}
            onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(31, 214, 255, 0.12)'; }}
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(31, 214, 255, 0.06)' }}>
              {['Raqam', 'Vaqt', 'Xavf', 'Scam Turi', 'Holat', ''].map((h, i) => (
                <th key={i} className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider" style={{ color: '#6E8399' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredCalls.map((call) => {
              const risk = riskConfig[call.xavfDarajasi];
              const status = statusConfig[call.holat];
              return (
                <tr
                  key={call.id}
                  className="transition-colors"
                  style={{ borderBottom: '1px solid rgba(31, 214, 255, 0.04)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(31, 214, 255, 0.03)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                >
                  <td className="py-3.5 px-4">
                    <span className="font-mono text-sm font-medium" style={{ color: '#EAF6FF' }}>{call.raqam}</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="text-xs" style={{ color: '#6E8399' }}>{call.vaqt}</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold" style={{ background: risk.bg, color: risk.color, border: `1px solid ${risk.border}` }}>
                      {call.xavfDarajasi}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="text-sm" style={{ color: '#9BB5C9' }}>{call.scamTuri}</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold" style={{ background: status.bg, color: status.color, border: `1px solid ${status.border}` }}>
                      {call.holat}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded-lg transition-colors" style={{ color: '#6E8399' }} title="Tafsilotlar"
                        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(31, 214, 255, 0.08)'; e.currentTarget.style.color = '#1FD6FF'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#6E8399'; }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" />
                        </svg>
                      </button>
                      <button className="p-1.5 rounded-lg transition-colors" style={{ color: '#FF4D5E' }} title="Bloklash"
                        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255, 77, 94, 0.1)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10" /><path d="m4.9 4.9 14.2 14.2" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {filteredCalls.length === 0 && (
        <div className="py-12 text-center">
          <p className="text-sm" style={{ color: '#6E8399' }}>Hech qanday qo'ng'iroq topilmadi</p>
        </div>
      )}

      {filteredCalls.length > 0 && (
        <div className="flex items-center justify-between px-6 py-4 border-t" style={{ borderColor: 'rgba(31, 214, 255, 0.06)' }}>
          <p className="text-xs" style={{ color: '#6E8399' }}>
            Jami <span className="font-semibold" style={{ color: '#EAF6FF' }}>{filteredCalls.length}</span> natija
          </p>
          <div className="flex items-center gap-2">
            {['Oldingi', 'Keyingi'].map((label) => (
              <button key={label} className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all" style={{ background: 'rgba(31, 214, 255, 0.04)', border: '1px solid rgba(31, 214, 255, 0.12)', color: '#9BB5C9' }}>
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}