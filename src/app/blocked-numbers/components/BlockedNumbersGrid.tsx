'use client';
import React, { useState } from 'react';
import BlockedNumberCard from './BlockedNumberCard';

interface BlockedNumber {
  id: string;
  raqam: string;
  xavfDarajasi: 'Yuqori xavf' | "O'rtacha" | 'Past';
  scamTuri: string;
  bloklanganSana: string;
  urinishlarSoni: number;
  hisobotQilganlar: number;
}

const mockBlockedNumbers: BlockedNumber[] = [
  { id: 'b1', raqam: '+998 90 123 45 67', xavfDarajasi: 'Yuqori xavf', scamTuri: 'Soxta bank xodimi', bloklanganSana: '02 Aprel 2026', urinishlarSoni: 247, hisobotQilganlar: 189 },
  { id: 'b2', raqam: '+998 91 234 56 78', xavfDarajasi: "O'rtacha", scamTuri: 'Phishing urinishi', bloklanganSana: '01 Aprel 2026', urinishlarSoni: 156, hisobotQilganlar: 98 },
  { id: 'b3', raqam: '+998 93 345 67 89', xavfDarajasi: 'Yuqori xavf', scamTuri: "Sovg'a firibgarligi", bloklanganSana: '01 Aprel 2026', urinishlarSoni: 312, hisobotQilganlar: 234 },
  { id: 'b4', raqam: '+998 94 456 78 90', xavfDarajasi: "O'rtacha", scamTuri: 'Kredit taklifi', bloklanganSana: '31 Mart 2026', urinishlarSoni: 89, hisobotQilganlar: 45 },
  { id: 'b5', raqam: '+998 95 567 89 01', xavfDarajasi: 'Past', scamTuri: "Noma'lum raqam", bloklanganSana: '31 Mart 2026', urinishlarSoni: 23, hisobotQilganlar: 12 },
  { id: 'b6', raqam: '+998 97 678 90 12', xavfDarajasi: 'Yuqori xavf', scamTuri: 'Soxta bank xodimi', bloklanganSana: '30 Mart 2026', urinishlarSoni: 198, hisobotQilganlar: 156 },
  { id: 'b7', raqam: '+998 98 789 01 23', xavfDarajasi: "O'rtacha", scamTuri: 'Phishing SMS', bloklanganSana: '30 Mart 2026', urinishlarSoni: 134, hisobotQilganlar: 87 },
  { id: 'b8', raqam: '+998 99 890 12 34', xavfDarajasi: 'Yuqori xavf', scamTuri: "Sovg'a firibgarligi", bloklanganSana: '29 Mart 2026', urinishlarSoni: 267, hisobotQilganlar: 201 },
];

export default function BlockedNumbersGrid() {
  const [blockedNumbers, setBlockedNumbers] = useState(mockBlockedNumbers);

  const handleUnblock = (id: string) => {
    setBlockedNumbers(prev => prev.filter(num => num.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm" style={{ color: '#6E8399' }}>
          Jami <span className="font-semibold" style={{ color: '#EAF6FF' }}>{blockedNumbers.length}</span> bloklangan raqam
        </p>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: 'rgba(255, 77, 94, 0.08)', border: '1px solid rgba(255, 77, 94, 0.2)' }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#FF4D5E' }} />
          <span className="text-xs font-semibold" style={{ color: '#FF4D5E' }}>Faol himoya</span>
        </div>
      </div>

      {blockedNumbers.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {blockedNumbers.map((number) => (
            <BlockedNumberCard key={number.id} number={number} onUnblock={handleUnblock} />
          ))}
        </div>
      ) : (
        <div
          className="rounded-xl p-12 text-center"
          style={{
            background: 'rgba(10, 22, 40, 0.7)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(31, 214, 255, 0.1)',
          }}
        >
          <div className="text-5xl mb-4">🛡</div>
          <h3 className="text-lg font-semibold mb-2" style={{ color: '#EAF6FF' }}>Hech qanday bloklangan raqam yo'q</h3>
          <p className="text-sm max-w-md mx-auto" style={{ color: '#6E8399' }}>
            Shubhali raqamlarni AI yordamchi bilan tekshiring va xavfli raqamlarni bloklang.
          </p>
        </div>
      )}
    </div>
  );
}