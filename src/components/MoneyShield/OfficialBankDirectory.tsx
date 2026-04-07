'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BankEntry {
  id: string;
  name: string;
  number: string;
  color: string;
  abbr: string;
}

const BANKS: BankEntry[] = [
  { id: 'tbc', name: 'TBC Bank', number: '1557', color: '#1FD6FF', abbr: 'TBC' },
  { id: 'kapital', name: 'Kapitalbank', number: '1000', color: '#00FF9D', abbr: 'KB' },
  { id: 'xalq', name: "Xalq Banki", number: '1090', color: '#A78BFA', abbr: 'XB' },
  { id: 'sqb', name: 'SQB (Sanoatqurilish)', number: '1080', color: '#FFB800', abbr: 'SQB' },
  { id: 'nbu', name: "O'zbekiston Milliy Banki", number: '1060', color: '#FF4D5E', abbr: 'NBU' },
  { id: 'ipak', name: 'Ipak Yo\'li Bank', number: '1070', color: '#1FD6FF', abbr: 'IYB' },
];

export default function OfficialBankDirectory() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (bank: BankEntry) => {
    navigator.clipboard.writeText(bank.number).catch(() => {});
    setCopiedId(bank.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, rgba(8,18,36,0.95) 0%, rgba(5,12,26,0.97) 100%)',
        border: '1px solid rgba(31,214,255,0.16)',
        boxShadow: '0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(31,214,255,0.08)',
      }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-3 px-5 py-4"
        style={{ borderBottom: '1px solid rgba(31,214,255,0.1)' }}
      >
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background: 'rgba(31,214,255,0.1)',
            border: '1px solid rgba(31,214,255,0.25)',
            boxShadow: '0 0 16px rgba(31,214,255,0.15)',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="2" strokeLinecap="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <div>
          <h3 className="font-bold text-sm" style={{ color: '#E2EAF0' }}>Tasdiqlangan Bank Raqamlari</h3>
          <p className="text-xs mt-0.5" style={{ color: '#4A6070' }}>Rasmiy qo&apos;ng&apos;iroq markazlari</p>
        </div>
        <div
          className="ml-auto px-2.5 py-1 rounded-lg flex items-center gap-1.5"
          style={{
            background: 'rgba(31,214,255,0.08)',
            border: '1px solid rgba(31,214,255,0.2)',
          }}
        >
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#1FD6FF', boxShadow: '0 0 6px #1FD6FF' }} />
          <span className="text-xs font-semibold" style={{ color: '#1FD6FF' }}>Tasdiqlangan</span>
        </div>
      </div>

      {/* Warning banner */}
      <div
        className="mx-4 mt-4 px-4 py-3 rounded-xl flex items-start gap-3"
        style={{
          background: 'rgba(255,184,0,0.06)',
          border: '1px solid rgba(255,184,0,0.25)',
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFB800" strokeWidth="2" strokeLinecap="round" className="flex-shrink-0 mt-0.5">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
        <p className="text-xs leading-relaxed font-semibold" style={{ color: '#FFB800' }}>
          DIQQAT: Haqiqiy bank xodimi hech qachon sizdan SMS (OTP) kodni, karta parolini yoki ilova PIN-kodini so&apos;ramaydi!
        </p>
      </div>

      {/* Bank list */}
      <div className="p-4 space-y-2">
        {BANKS.map((bank, i) => (
          <motion.div
            key={bank.id}
            className="flex items-center gap-3 px-4 py-3 rounded-xl"
            style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.05)',
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, type: 'spring', stiffness: 380, damping: 28 }}
            whileHover={{ background: 'rgba(255,255,255,0.04)', borderColor: `${bank.color}22` }}
          >
            {/* Avatar */}
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-xs"
              style={{
                background: `${bank.color}14`,
                border: `1px solid ${bank.color}30`,
                color: bank.color,
                boxShadow: `0 0 12px ${bank.color}18`,
              }}
            >
              {bank.abbr.slice(0, 2)}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate" style={{ color: '#C8D8E4' }}>{bank.name}</p>
              <p className="text-xs font-mono mt-0.5" style={{ color: bank.color }}>{bank.number}</p>
            </div>

            {/* Copy button */}
            <div className="relative flex-shrink-0">
              <motion.button
                onClick={() => handleCopy(bank)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                style={{
                  background: copiedId === bank.id ? 'rgba(0,255,157,0.12)' : 'rgba(31,214,255,0.08)',
                  border: `1px solid ${copiedId === bank.id ? 'rgba(0,255,157,0.3)' : 'rgba(31,214,255,0.2)'}`,
                  color: copiedId === bank.id ? '#00FF9D' : '#1FD6FF',
                }}
                whileTap={{ scale: 0.92 }}
                aria-label={`${bank.name} raqamini nusxalash`}
              >
                {copiedId === bank.id ? "Ko'chirildi ✓" : 'Nusxalash'}
              </motion.button>

              {/* Tooltip */}
              <AnimatePresence>
                {copiedId === bank.id && (
                  <motion.div
                    className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap pointer-events-none"
                    style={{
                      background: 'rgba(0,255,157,0.15)',
                      border: '1px solid rgba(0,255,157,0.3)',
                      color: '#00FF9D',
                    }}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                  >
                    Nusxalandi!
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
