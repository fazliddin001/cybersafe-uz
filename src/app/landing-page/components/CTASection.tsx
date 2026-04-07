import React from 'react';
import Link from 'next/link';

export default function CTASection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: '#030712' }}>
      <div className="max-w-5xl mx-auto">
        <div
          className="relative rounded-3xl p-12 sm:p-16 overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(31, 214, 255, 0.06) 0%, rgba(0, 255, 157, 0.04) 50%, rgba(10, 22, 40, 0.9) 100%)',
            border: '1px solid rgba(31, 214, 255, 0.2)',
          }}
        >
          {/* Cyber Grid Background */}
          <div className="absolute inset-0 cyber-grid-bg opacity-40 pointer-events-none" />

          {/* Ambient Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 pointer-events-none" style={{ background: 'radial-gradient(ellipse, rgba(31, 214, 255, 0.12) 0%, transparent 70%)' }} />

          <div className="relative text-center space-y-8">
            {/* Shield Icon */}
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl neon-glow" style={{ background: 'linear-gradient(135deg, rgba(31, 214, 255, 0.15) 0%, rgba(0, 255, 157, 0.1) 100%)', border: '1px solid rgba(31, 214, 255, 0.3)' }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="url(#ctaGrad)" strokeWidth="1.5">
                <defs>
                  <linearGradient id="ctaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1FD6FF" />
                    <stop offset="100%" stopColor="#00FF9D" />
                  </linearGradient>
                </defs>
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight" style={{ color: '#EAF6FF' }}>
                Bugun Himoyalaning
              </h2>
              <p className="text-lg max-w-2xl mx-auto" style={{ color: '#9BB5C9' }}>
                15,000+ foydalanuvchi bu oyda CyberSafe-UZ bilan himoyalangan. Keyingi scam qurboni bo'lmang — hoziroq bepul boshlang.
              </p>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/sign-up-login-screen"
                className="inline-flex items-center gap-2 px-10 py-4 rounded-xl font-semibold text-base transition-all duration-200 neon-glow"
                style={{ background: 'linear-gradient(135deg, #1FD6FF 0%, #00C2FF 100%)', color: '#030712' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                Bepul Ro'yxatdan O'tish
              </Link>
              <Link
                href="/security-dashboard"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base transition-all duration-200 border"
                style={{ borderColor: 'rgba(31, 214, 255, 0.25)', color: '#9BB5C9', background: 'rgba(31, 214, 255, 0.04)' }}
              >
                Demo Ko'rish
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Trust Signals */}
            <div className="flex flex-wrap items-center justify-center gap-8 pt-4">
              {[
                { icon: '✓', text: 'Kredit karta talab qilinmaydi' },
                { icon: '🔒', text: 'AES-256 shifrlangan' },
                { icon: '⚡', text: 'Darhol faollashadi' },
              ]?.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-sm font-bold" style={{ color: '#00FF9D' }}>{item?.icon}</span>
                  <span className="text-sm" style={{ color: '#6E8399' }}>{item?.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}