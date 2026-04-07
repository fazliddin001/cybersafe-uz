'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import AIChatInterface from './components/AIChatInterface';
import QuickPrompts from './components/QuickPrompts';
import SecurityVerificationModal from '@/components/ui/SecurityVerificationModal';

export default function AIAssistant() {
  const [showVerification, setShowVerification] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  const handleVerified = (_token: string) => {
    setIsVerified(true);
    setShowVerification(false);
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight" style={{ color: '#EAF6FF' }}>AI Yordamchi</h1>
            <p className="text-sm" style={{ color: '#9BB5C9' }}>Har qanday raqamni tekshiring va xavfsizlik bo'yicha maslahat oling</p>
          </div>
          {/* Verification Status Badge */}
          <button
            onClick={() => !isVerified && setShowVerification(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium flex-shrink-0 transition-all duration-200"
            style={{
              background: isVerified ? 'rgba(0, 255, 157, 0.08)' : 'rgba(255, 200, 87, 0.08)',
              border: `1px solid ${isVerified ? 'rgba(0,255,157,0.25)' : 'rgba(255,200,87,0.25)'}`,
              color: isVerified ? '#00FF9D' : '#FFC857',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: isVerified ? '#00FF9D' : '#FFC857' }} />
            {isVerified ? 'Tasdiqlangan' : 'Tasdiqlanmagan'}
          </button>
        </div>

        {/* Security notice if not verified */}
        {!isVerified && (
          <div
            className="flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-all duration-200"
            style={{
              background: 'rgba(255, 200, 87, 0.04)',
              border: '1px solid rgba(255, 200, 87, 0.15)',
            }}
            onClick={() => setShowVerification(true)}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(255,200,87,0.3)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,200,87,0.15)'; }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
              <path d="M12 2L4 6v6c0 5.5 3.5 10.7 8 12 4.5-1.3 8-6.5 8-12V6L12 2z" stroke="#FFC857" strokeWidth="1.5" />
              <path d="M12 8v4M12 16h.01" stroke="#FFC857" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <div className="flex-1">
              <p className="text-sm font-medium" style={{ color: '#FFC857' }}>Xavfsizlik tekshiruvi talab qilinadi</p>
              <p className="text-xs mt-0.5" style={{ color: '#6E8399' }}>AI yordamchidan foydalanish uchun qisqa tasdiqlashdan o'ting</p>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6E8399" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
        )}

        {/* Quick Prompts */}
        <QuickPrompts />

        {/* Chat Interface */}
        <AIChatInterface />
      </div>

      {/* Security Verification Modal */}
      <SecurityVerificationModal
        isOpen={showVerification}
        onClose={() => setShowVerification(false)}
        onVerified={handleVerified}
        context="ai-chat"
        provider="mock"
      />
    </AppLayout>
  );
}