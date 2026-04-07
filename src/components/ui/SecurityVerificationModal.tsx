'use client';
import React, { useState, useEffect, useCallback } from 'react';

interface SecurityVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVerified: (token: string) => void;
  /** Context for which flow triggered this check */
  context?: 'login' | 'phone-verify' | 'ai-chat' | 'high-risk' | 'admin' | 'brute-force';
  /** Provider: 'turnstile' | 'recaptcha' | 'mock' */
  provider?: 'turnstile' | 'recaptcha' | 'mock';
}

/**
 * ARCHITECTURE NOTES:
 * ─────────────────────────────────────────────────────────────────────────────
 * 1. CLOUDFLARE TURNSTILE SUPPORT
 *    - Load script: <script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
 *    - Render widget: window.turnstile.render('#cf-turnstile', { sitekey: NEXT_PUBLIC_CF_TURNSTILE_SITE_KEY, callback: onToken })
 *    - Server-side verify: POST https://challenges.cloudflare.com/turnstile/v0/siteverify
 *      with { secret: CF_TURNSTILE_SECRET_KEY, response: token }
 *
 * 2. RECAPTCHA v3 SUPPORT
 *    - Load script: <script src="https://www.google.com/recaptcha/api.js?render=SITE_KEY" />
 *    - Execute: grecaptcha.execute(SITE_KEY, { action: 'login' }).then(token => ...)
 *    - Server-side verify: POST https://www.google.com/recaptcha/api/siteverify
 *      with { secret: RECAPTCHA_SECRET_KEY, response: token }
 *
 * 3. SERVER-SIDE VERIFICATION (REQUIRED)
 *    - NEVER trust frontend-only token validation
 *    - Always POST token to your backend /api/verify-captcha endpoint
 *    - Backend verifies with provider, returns { success, score, action }
 *    - Only proceed with action if score >= 0.5 (reCAPTCHA) or success === true (Turnstile)
 *
 * 4. SUSPICIOUS REQUEST SCORING
 *    - Track: failed attempts, IP reputation, device fingerprint, session age
 *    - Escalate challenge difficulty based on risk score
 *    - Integrate with: Cloudflare WAF, Supabase RLS, custom rate limiter
 *
 * 5. BRUTE-FORCE MITIGATION
 *    - After 3 failed attempts: trigger CAPTCHA
 *    - After 5 failed attempts: temporary lockout (15 min)
 *    - After 10 failed attempts: permanent block + admin alert
 *    - Rate limit: max 10 requests/min per IP, 30 requests/hour per user
 *
 * 6. RATE LIMITING ESCALATION
 *    - Level 1 (0-3 fails): Normal flow
 *    - Level 2 (3-5 fails): CAPTCHA required
 *    - Level 3 (5-10 fails): CAPTCHA + email/SMS confirmation
 *    - Level 4 (10+ fails): Account lock + admin notification
 * ─────────────────────────────────────────────────────────────────────────────
 */

const CONTEXT_LABELS: Record<string, string> = {
  'login': 'Tizimga kirish',
  'phone-verify': 'Telefon tasdiqlash',
  'ai-chat': 'AI yordamchi',
  'high-risk': 'Yuqori xavfli amal',
  'admin': 'Admin panel',
  'brute-force': 'Shubhali faollik',
};

export default function SecurityVerificationModal({
  isOpen,
  onClose,
  onVerified,
  context = 'login',
  provider = 'mock',
}: SecurityVerificationModalProps) {
  const [status, setStatus] = useState<'idle' | 'verifying' | 'success' | 'failed'>('idle');
  const [progress, setProgress] = useState(0);
  const [dots, setDots] = useState('');

  // Animate dots
  useEffect(() => {
    if (status !== 'verifying') return;
    const interval = setInterval(() => {
      setDots((d) => (d.length >= 3 ? '' : d + '.'));
    }, 400);
    return () => clearInterval(interval);
  }, [status]);

  // Animate progress bar during verification
  useEffect(() => {
    if (status !== 'verifying') return;
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 90) { clearInterval(interval); return 90; }
        return p + Math.random() * 15;
      });
    }, 200);
    return () => clearInterval(interval);
  }, [status]);

  const handleMockVerify = useCallback(() => {
    setStatus('verifying');
    // Simulate async verification (replace with real provider call)
    setTimeout(() => {
      const mockToken = `mock_verified_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      setProgress(100);
      setTimeout(() => {
        setStatus('success');
        setTimeout(() => {
          onVerified(mockToken);
          setStatus('idle');
          setProgress(0);
        }, 800);
      }, 300);
    }, 1800);
  }, [onVerified]);

  const handleClose = useCallback(() => {
    if (status === 'verifying') return;
    setStatus('idle');
    setProgress(0);
    onClose();
  }, [status, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      style={{ background: 'rgba(3, 7, 18, 0.85)', backdropFilter: 'blur(12px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
    >
      {/* Modal Panel */}
      <div
        className="relative w-full max-w-md rounded-2xl overflow-hidden"
        style={{
          background: 'linear-gradient(145deg, rgba(7,17,31,0.98) 0%, rgba(10,22,40,0.98) 100%)',
          border: '1px solid rgba(31, 214, 255, 0.2)',
          boxShadow: '0 0 60px rgba(31, 214, 255, 0.12), 0 0 120px rgba(0, 255, 157, 0.06), inset 0 1px 0 rgba(31,214,255,0.1)',
        }}
      >
        {/* Top accent line */}
        <div className="h-0.5 w-full" style={{ background: 'linear-gradient(90deg, transparent, #1FD6FF 30%, #00FF9D 70%, transparent)' }} />

        {/* Scanner line animation */}
        <div className="absolute top-0 left-0 right-0 h-px opacity-60 pointer-events-none" style={{
          background: 'linear-gradient(90deg, transparent, #1FD6FF, transparent)',
          animation: 'scan 3s linear infinite',
        }} />

        <div className="p-8">
          {/* Shield Icon */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              {/* Glow rings */}
              <div className="absolute inset-0 rounded-full" style={{
                background: 'radial-gradient(circle, rgba(31,214,255,0.15) 0%, transparent 70%)',
                transform: 'scale(2)',
              }} />
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center relative"
                style={{
                  background: 'linear-gradient(135deg, rgba(31,214,255,0.12) 0%, rgba(0,255,157,0.08) 100%)',
                  border: '1px solid rgba(31, 214, 255, 0.3)',
                  boxShadow: '0 0 30px rgba(31, 214, 255, 0.2)',
                }}
              >
                {status === 'success' ? (
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="#00FF9D" strokeWidth="1.5" />
                    <path d="M8 12l3 3 5-5" stroke="#00FF9D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : status === 'verifying' ? (
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="animate-spin">
                    <circle cx="12" cy="12" r="10" stroke="rgba(31,214,255,0.2)" strokeWidth="1.5" />
                    <path d="M12 2a10 10 0 0 1 10 10" stroke="#1FD6FF" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                ) : (
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                    <defs>
                      <linearGradient id="shield-modal-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1FD6FF" />
                        <stop offset="100%" stopColor="#00FF9D" />
                      </linearGradient>
                    </defs>
                    <path d="M12 2L4 6v6c0 5.5 3.5 10.7 8 12 4.5-1.3 8-6.5 8-12V6L12 2z" stroke="url(#shield-modal-grad)" strokeWidth="1.5" strokeLinejoin="round" />
                    <path d="M9 12l2 2 4-4" stroke="#00FF9D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold mb-2" style={{ color: '#EAF6FF', letterSpacing: '-0.02em' }}>
              Xavfsizlik tekshiruvi
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: '#9BB5C9' }}>
              Davom etish uchun qisqa xavfsizlik tasdig'idan o'ting. Bu platformani xavfsiz saqlashga yordam beradi.
            </p>
          </div>

          {/* Context Badge */}
          <div className="flex justify-center mb-6">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
              style={{
                background: 'rgba(31, 214, 255, 0.08)',
                border: '1px solid rgba(31, 214, 255, 0.2)',
                color: '#1FD6FF',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#1FD6FF' }} />
              {CONTEXT_LABELS[context] || context}
            </div>
          </div>

          {/* CAPTCHA / Verification Area */}
          <div
            className="rounded-xl p-5 mb-5"
            style={{
              background: 'rgba(3, 7, 18, 0.6)',
              border: '1px solid rgba(31, 214, 255, 0.1)',
            }}
          >
            {provider === 'mock' ? (
              /* Mock CAPTCHA UI — replace with real Turnstile/reCAPTCHA widget */
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium" style={{ color: '#6E8399' }}>
                    Xavfsizlik tekshiruvi
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded" style={{ background: 'rgba(0,255,157,0.08)', color: '#00FF9D', border: '1px solid rgba(0,255,157,0.2)' }}>
                    DEMO
                  </span>
                </div>

                {/* Fake CAPTCHA challenge box */}
                <div
                  className="flex items-center gap-4 p-4 rounded-lg cursor-pointer transition-all duration-200"
                  style={{
                    background: status === 'success' ?'rgba(0, 255, 157, 0.06)' :'rgba(31, 214, 255, 0.04)',
                    border: `1px solid ${status === 'success' ? 'rgba(0,255,157,0.3)' : 'rgba(31,214,255,0.15)'}`,
                  }}
                  onClick={status === 'idle' ? handleMockVerify : undefined}
                >
                  {/* Checkbox */}
                  <div
                    className="w-6 h-6 rounded flex items-center justify-center flex-shrink-0 transition-all duration-300"
                    style={{
                      background: status === 'success' ? '#00FF9D' : status === 'verifying' ? 'rgba(31,214,255,0.2)' : 'rgba(255,255,255,0.05)',
                      border: `2px solid ${status === 'success' ? '#00FF9D' : status === 'verifying' ? '#1FD6FF' : 'rgba(255,255,255,0.2)'}`,
                    }}
                  >
                    {status === 'success' && (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="M5 13l4 4L19 7" stroke="#030712" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                    {status === 'verifying' && (
                      <div className="w-3 h-3 rounded-full border-2 border-t-transparent animate-spin" style={{ borderColor: '#1FD6FF', borderTopColor: 'transparent' }} />
                    )}
                  </div>

                  <span className="text-sm font-medium" style={{ color: status === 'success' ? '#00FF9D' : '#9BB5C9' }}>
                    {status === 'success' ?'Tasdiqlandi — siz inson ekanligingiz isbotlandi'
                      : status === 'verifying'
                      ? `Tekshirilmoqda${dots}`
                      : 'Men robot emasman'}
                  </span>
                </div>

                {/* Progress bar */}
                {(status === 'verifying' || status === 'success') && (
                  <div className="h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${progress}%`,
                        background: status === 'success' ?'linear-gradient(90deg, #00FF9D, #00D97E)' :'linear-gradient(90deg, #1FD6FF, #00C2FF)',
                      }}
                    />
                  </div>
                )}

                {/* Provider note */}
                <p className="text-xs text-center" style={{ color: '#6E8399' }}>
                  Ishlab chiqarishda: Cloudflare Turnstile yoki Google reCAPTCHA
                </p>
              </div>
            ) : (
              /* Real provider placeholder */
              <div id="cf-turnstile" className="flex justify-center" />
            )}
          </div>

          {/* Protected Status */}
          <div
            className="flex items-center gap-3 p-3 rounded-xl mb-5"
            style={{
              background: 'rgba(0, 255, 157, 0.04)',
              border: '1px solid rgba(0, 255, 157, 0.12)',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
              <path d="M12 2L4 6v6c0 5.5 3.5 10.7 8 12 4.5-1.3 8-6.5 8-12V6L12 2z" stroke="#00FF9D" strokeWidth="1.5" />
              <path d="M9 12l2 2 4-4" stroke="#00FF9D" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <div>
              <p className="text-xs font-medium" style={{ color: '#00FF9D' }}>Himoyalangan ulanish</p>
              <p className="text-xs" style={{ color: '#6E8399' }}>TLS 1.3 • AES-256 • Anti-bot himoya faol</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleClose}
              disabled={status === 'verifying'}
              className="flex-1 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 disabled:opacity-40"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: '#6E8399',
              }}
              onMouseEnter={(e) => { if (status !== 'verifying') e.currentTarget.style.color = '#9BB5C9'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = '#6E8399'; }}
            >
              Bekor qilish
            </button>
            {status === 'idle' && (
              <button
                onClick={handleMockVerify}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
                style={{
                  background: 'linear-gradient(135deg, #1FD6FF 0%, #00C2FF 100%)',
                  color: '#030712',
                  boxShadow: '0 0 20px rgba(31, 214, 255, 0.3)',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 0 30px rgba(31, 214, 255, 0.5)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 0 20px rgba(31, 214, 255, 0.3)'; }}
              >
                Tasdiqlash
              </button>
            )}
          </div>
        </div>

        {/* Bottom accent */}
        <div className="h-0.5 w-full" style={{ background: 'linear-gradient(90deg, transparent, rgba(0,255,157,0.3) 50%, transparent)' }} />
      </div>
    </div>
  );
}
