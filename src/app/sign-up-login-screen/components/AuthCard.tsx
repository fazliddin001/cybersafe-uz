'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import PhoneInput from './PhoneInput';
import OTPInput from './OTPInput';
import { toast } from 'sonner';

export default function AuthCard() {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handlePhoneSubmit = async (phone: string) => {
    setIsLoading(true);
    setPhoneNumber(phone);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    setStep('otp');
    toast.success('SMS kod yuborildi', {
      description: `${phone} raqamiga tasdiqlash kodi yuborildi`,
    });
  };

  const handleOTPSubmit = async (otp: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    if (otp !== '123456') {
      setIsLoading(false);
      toast.error("Noto'g'ri kod", { description: "Demo uchun 123456 ni ishlating" });
      return;
    }
    if (typeof window !== 'undefined') {
      localStorage.setItem('cybersafe_demo_auth', 'true');
    }
    setIsLoading(false);
    toast.success('Muvaffaqiyatli kirildi', { description: 'Dashboard sahifasiga yo\'naltirilmoqda...' });
    setTimeout(() => router.push('/security-dashboard'), 500);
  };

  return (
    <div className="relative w-full max-w-md">
      {/* Logo */}
      <div className="flex items-center justify-center gap-2.5 mb-10">
        <AppLogo size={40} />
        <span className="font-display text-xl font-semibold tracking-tight">
          <span style={{ color: '#1FD6FF' }}>CyberSafe</span>
          <span style={{ color: '#00FF9D' }}>-UZ</span>
        </span>
      </div>

      {/* Auth Card */}
      <div
        className="rounded-2xl p-8 space-y-6 scanner-line"
        style={{
          background: 'rgba(10, 22, 40, 0.85)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(31, 214, 255, 0.15)',
          boxShadow: '0 0 40px rgba(31, 214, 255, 0.08), 0 16px 64px rgba(0, 0, 0, 0.5)',
        }}
      >
        {/* Step Indicator */}
        <div className="flex items-center gap-3 mb-2">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: step === 'phone' ? '#1FD6FF' : 'rgba(0, 255, 157, 0.2)', color: step === 'phone' ? '#030712' : '#00FF9D', border: step !== 'phone' ? '1px solid rgba(0, 255, 157, 0.4)' : 'none' }}>
              {step === 'otp' ? '✓' : '1'}
            </div>
            <span className="text-xs font-medium" style={{ color: step === 'phone' ? '#EAF6FF' : '#00FF9D' }}>Raqam</span>
          </div>
          <div className="flex-1 h-px" style={{ background: 'rgba(31, 214, 255, 0.2)' }} />
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: step === 'otp' ? '#1FD6FF' : 'rgba(31, 214, 255, 0.1)', color: step === 'otp' ? '#030712' : '#6E8399', border: step !== 'otp' ? '1px solid rgba(31, 214, 255, 0.2)' : 'none' }}>
              2
            </div>
            <span className="text-xs font-medium" style={{ color: step === 'otp' ? '#EAF6FF' : '#6E8399' }}>Tasdiqlash</span>
          </div>
        </div>

        {/* Header */}
        <div className="space-y-1.5">
          <h1 className="text-2xl font-bold" style={{ color: '#EAF6FF' }}>
            {step === 'phone' ? 'Xavfsiz Kirish' : 'Kodni Tasdiqlang'}
          </h1>
          <p className="text-sm" style={{ color: '#9BB5C9' }}>
            {step === 'phone' ?'Telefon raqamingiz bilan davom eting'
              : `${phoneNumber} raqamiga yuborilgan kodni kiriting`}
          </p>
        </div>

        {/* Security Badge */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: 'rgba(0, 255, 157, 0.06)', border: '1px solid rgba(0, 255, 157, 0.2)' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00FF9D" strokeWidth="2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <span className="text-xs font-medium" style={{ color: '#00FF9D' }}>AES-256 shifrlangan • Xavfsiz ulanish</span>
        </div>

        {/* Form */}
        {step === 'phone' ? (
          <PhoneInput onSubmit={handlePhoneSubmit} isLoading={isLoading} />
        ) : (
          <OTPInput
            phoneNumber={phoneNumber}
            onSubmit={handleOTPSubmit}
            onBack={() => setStep('phone')}
            isLoading={isLoading}
          />
        )}

        {/* Info */}
        {step === 'phone' && (
          <div className="flex items-start gap-2.5 pt-2 border-t" style={{ borderColor: 'rgba(31, 214, 255, 0.1)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="2" className="flex-shrink-0 mt-0.5">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4M12 8h.01" />
            </svg>
            <p className="text-xs" style={{ color: '#6E8399' }}>
              Telefon tasdiqlanishi sizning hisobingizni ruxsatsiz kirishdan himoya qiladi va AI yordamchiga maxsus tavsiyalar berishga yordam beradi.
            </p>
          </div>
        )}
      </div>

      {/* Demo Credentials */}
      <div className="mt-5 rounded-xl p-4" style={{ background: 'rgba(31, 214, 255, 0.04)', border: '1px solid rgba(31, 214, 255, 0.12)' }}>
        <div className="flex items-center gap-2 mb-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4M12 8h.01" />
          </svg>
          <span className="text-xs font-semibold" style={{ color: '#1FD6FF' }}>Demo uchun</span>
        </div>
        <p className="text-xs" style={{ color: '#6E8399' }}>
          Har qanday +998 bilan boshlanadigan raqamni kiriting va OTP sifatida{' '}
          <span className="font-mono font-bold" style={{ color: '#EAF6FF' }}>123456</span> ni ishlating.
        </p>
      </div>
    </div>
  );
}