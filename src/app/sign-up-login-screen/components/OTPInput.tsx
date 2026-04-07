'use client';
import React, { useState, useRef, useEffect } from 'react';

interface OTPInputProps {
  phoneNumber: string;
  onSubmit: (otp: string) => void;
  onBack: () => void;
  isLoading: boolean;
}

export default function OTPInput({ phoneNumber, onSubmit, onBack, isLoading }: OTPInputProps) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    if (value && !/^\d$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError('');
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
    if (newOtp.every(d => d !== '') && index === 5) handleSubmit(newOtp.join(''));
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) inputRefs.current[index - 1]?.focus();
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').slice(0, 6);
    if (!/^\d+$/.test(pasted)) return;
    const newOtp = pasted.split('').concat(Array(6 - pasted.length).fill(''));
    setOtp(newOtp);
    inputRefs.current[Math.min(pasted.length, 5)]?.focus();
    if (pasted.length === 6) handleSubmit(pasted);
  };

  const handleSubmit = (otpString: string) => {
    if (otpString.length !== 6) { setError('6 raqamli kodni kiriting'); return; }
    onSubmit(otpString);
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSubmit(otp.join(''));
  };

  return (
    <form onSubmit={handleManualSubmit} className="space-y-6">
      <div className="space-y-3">
        <label className="block text-sm font-medium" style={{ color: '#9BB5C9' }}>
          Tasdiqlash kodi
        </label>
        <div className="flex gap-2 justify-center">
          {otp.map((digit, index) => (
            <input
              key={`otp-${index}`}
              ref={el => { inputRefs.current[index] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              className="w-11 h-14 text-center text-xl font-bold rounded-xl outline-none transition-all font-mono"
              style={{
                background: digit ? 'rgba(31, 214, 255, 0.1)' : 'rgba(31, 214, 255, 0.04)',
                border: `1px solid ${digit ? 'rgba(31, 214, 255, 0.5)' : 'rgba(31, 214, 255, 0.15)'}`,
                color: '#EAF6FF',
                boxShadow: digit ? '0 0 10px rgba(31, 214, 255, 0.15)' : 'none',
              }}
              onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(31, 214, 255, 0.6)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(31, 214, 255, 0.1)'; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = digit ? 'rgba(31, 214, 255, 0.5)' : 'rgba(31, 214, 255, 0.15)'; e.currentTarget.style.boxShadow = digit ? '0 0 10px rgba(31, 214, 255, 0.15)' : 'none'; }}
              disabled={isLoading}
            />
          ))}
        </div>
        {error && (
          <p className="text-xs text-center flex items-center justify-center gap-1.5" style={{ color: '#FF4D5E' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" />
            </svg>
            {error}
          </p>
        )}
        <p className="text-xs text-center" style={{ color: '#6E8399' }}>
          SMS orqali yuborilgan 6 raqamli kodni kiriting
        </p>
      </div>

      <div className="space-y-3">
        <button
          type="submit"
          disabled={isLoading || otp.some(d => !d)}
          className="w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 neon-glow"
          style={{
            background: isLoading || otp.some(d => !d) ? 'rgba(31, 214, 255, 0.3)' : 'linear-gradient(135deg, #1FD6FF 0%, #00C2FF 100%)',
            color: '#030712',
            cursor: isLoading || otp.some(d => !d) ? 'not-allowed' : 'pointer',
          }}
        >
          {isLoading ? (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="animate-spin">
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              </svg>
              Tekshirilmoqda...
            </>
          ) : (
            <>
              Tasdiqlash
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onBack}
          disabled={isLoading}
          className="w-full py-3 rounded-xl font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2 border"
          style={{ borderColor: 'rgba(31, 214, 255, 0.15)', color: '#9BB5C9', background: 'transparent' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Orqaga
        </button>
      </div>

      <div className="text-center">
        <button type="button" disabled={isLoading} className="text-xs transition-colors" style={{ color: '#1FD6FF' }}>
          Kodni qayta yuborish
        </button>
      </div>
    </form>
  );
}