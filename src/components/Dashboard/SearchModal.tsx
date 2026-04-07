'use client';
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const quickSuggestions = [
  { label: '+998 90 123 45 67', icon: '📞', category: 'Raqam', href: '/blocked-numbers' },
  { label: 'Shubhali qo\'ng\'iroqlar', icon: '⚠️', category: 'Tahdid', href: '/call-protection' },
  { label: 'Bloklangan raqamlar', icon: '🚫', category: 'Himoya', href: '/blocked-numbers' },
  { label: 'OTP himoya', icon: '🔐', category: 'Xavfsizlik', href: '/education' },
  { label: 'AI tavsiya', icon: '🤖', category: 'AI', href: '/ai-assistant' },
  { label: 'Xavfsizlik markazi', icon: '🛡', category: 'Markaz', href: '/security-dashboard' },
];

const pages = [
  { label: 'Bosh sahifa', icon: '⊞', href: '/security-dashboard' },
  { label: 'Himoya', icon: '🛡', href: '/call-protection' },
  { label: 'AI Yordamchi', icon: '🤖', href: '/ai-assistant' },
  { label: 'Bloklangan raqamlar', icon: '🚫', href: '/blocked-numbers' },
  { label: "Ta\'lim", icon: '📚', href: '/education' },
];

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = query.length > 0
    ? [...quickSuggestions, ...pages].filter(s => s.label.toLowerCase().includes(query.toLowerCase()))
    : quickSuggestions;

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setActiveIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (!isOpen) return;
      }
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowDown') setActiveIndex(i => Math.min(i + 1, filtered.length - 1));
      if (e.key === 'ArrowUp') setActiveIndex(i => Math.max(i - 1, 0));
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, filtered.length, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center pt-20 px-4"
      style={{ background: 'rgba(3, 7, 18, 0.85)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl overflow-hidden"
        style={{
          background: 'rgba(7, 17, 31, 0.98)',
          border: '1px solid rgba(31, 214, 255, 0.2)',
          boxShadow: '0 0 60px rgba(31, 214, 255, 0.15), 0 25px 50px rgba(0,0,0,0.5)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b" style={{ borderColor: 'rgba(31, 214, 255, 0.1)' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="2">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={e => { setQuery(e.target.value); setActiveIndex(0); }}
            placeholder="Qidirish... (raqam, tahdid, sahifa)"
            className="flex-1 bg-transparent outline-none text-sm"
            style={{ color: '#E2EAF0', caretColor: '#1FD6FF' }}
          />
          <kbd className="px-2 py-0.5 rounded text-xs font-mono" style={{ background: 'rgba(31, 214, 255, 0.08)', color: '#6E8399', border: '1px solid rgba(31, 214, 255, 0.15)' }}>ESC</kbd>
        </div>

        {/* Results */}
        <div className="py-2 max-h-80 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="px-4 py-6 text-center text-sm" style={{ color: '#6E8399' }}>Natija topilmadi</div>
          ) : (
            <>
              <div className="px-4 py-1.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#6E8399' }}>
                {query ? 'Natijalar' : 'Tezkor qidiruv'}
              </div>
              {filtered.map((item, i) => (
                <Link
                  key={i}
                  href={item.href}
                  onClick={onClose}
                  className="flex items-center gap-3 px-4 py-2.5 transition-all duration-150"
                  style={{
                    background: i === activeIndex ? 'rgba(31, 214, 255, 0.08)' : 'transparent',
                    borderLeft: i === activeIndex ? '2px solid #1FD6FF' : '2px solid transparent',
                  }}
                  onMouseEnter={() => setActiveIndex(i)}
                >
                  <span className="text-lg w-7 text-center">{item.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate" style={{ color: '#E2EAF0' }}>{item.label}</div>
                  </div>
                  {'category' in item && (
                    <span className="text-xs px-2 py-0.5 rounded-full flex-shrink-0" style={{ background: 'rgba(31, 214, 255, 0.1)', color: '#1FD6FF' }}>
                      {(item as typeof quickSuggestions[0]).category}
                    </span>
                  )}
                </Link>
              ))}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 border-t flex items-center gap-4 text-xs" style={{ borderColor: 'rgba(31, 214, 255, 0.08)', color: '#6E8399' }}>
          <span><kbd className="font-mono">↑↓</kbd> navigatsiya</span>
          <span><kbd className="font-mono">Enter</kbd> ochish</span>
          <span><kbd className="font-mono">Ctrl+K</kbd> qidiruv</span>
        </div>
      </div>
    </div>
  );
}
