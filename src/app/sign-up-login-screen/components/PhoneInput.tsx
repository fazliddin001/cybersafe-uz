'use client';
import React, { useState } from 'react';

interface PhoneInputProps {
  onSubmit: (phone: string) => void;
  isLoading: boolean;
}

export default function PhoneInput({ onSubmit, isLoading }: PhoneInputProps) {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!phone.startsWith('+998')) {
      setError('Raqam +998 bilan boshlanishi kerak');
      return;
    }
    if (phone.length !== 13) {
      setError("To'liq raqamni kiriting (+998 XX XXX XX XX)");
      return;
    }
    onSubmit(phone);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    if (!value.startsWith('+998')) {
      value = '+998' + value.replace(/^\+?998?/, '');
    }
    value = '+998' + value.slice(4).replace(/\D/g, '');
    value = value.slice(0, 13);
    setPhone(value);
    setError('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="phone" className="block text-sm font-medium" style={{ color: '#9BB5C9' }}>
          Telefon raqam
        </label>
        <div className="relative">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6E8399" strokeWidth="2">
              <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
              <path d="M12 18h.01" />
            </svg>
          </div>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={handlePhoneChange}
            placeholder="+998 XX XXX XX XX"
            className="w-full pl-11 pr-4 py-3.5 rounded-xl font-mono text-sm outline-none transition-all"
            style={{
              background: 'rgba(31, 214, 255, 0.04)',
              border: `1px solid ${error ? 'rgba(255, 77, 94, 0.5)' : 'rgba(31, 214, 255, 0.15)'}`,
              color: '#EAF6FF',
            }}
            onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(31, 214, 255, 0.5)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(31, 214, 255, 0.1)'; }}
            onBlur={(e) => { e.currentTarget.style.borderColor = error ? 'rgba(255, 77, 94, 0.5)' : 'rgba(31, 214, 255, 0.15)'; e.currentTarget.style.boxShadow = 'none'; }}
            disabled={isLoading}
          />
        </div>
        {error && (
          <p className="text-xs flex items-center gap-1.5" style={{ color: '#FF4D5E' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" />
            </svg>
            {error}
          </p>
        )}
        <p className="text-xs" style={{ color: '#6E8399' }}>Format: +998 90 123 45 67</p>
      </div>

      <button
        type="submit"
        disabled={isLoading || phone.length !== 13}
        className="w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 neon-glow"
        style={{
          background: isLoading || phone.length !== 13 ? 'rgba(31, 214, 255, 0.3)' : 'linear-gradient(135deg, #1FD6FF 0%, #00C2FF 100%)',
          color: '#030712',
          cursor: isLoading || phone.length !== 13 ? 'not-allowed' : 'pointer',
        }}
      >
        {isLoading ? (
          <>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="animate-spin">
              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
            Yuborilmoqda...
          </>
        ) : (
          <>
            SMS Kod Olish
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </>
        )}
      </button>
    </form>
  );
}