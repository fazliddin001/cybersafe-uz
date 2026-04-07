'use client';
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import CyberSafeLogo from '@/components/ui/CyberSafeLogo';

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(31, 214, 255, ${p.opacity})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden" style={{ background: 'linear-gradient(180deg, #030712 0%, #07111F 60%, #0A1628 100%)' }}>
      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Cyber Grid */}
      <div className="absolute inset-0 cyber-grid-bg opacity-60 pointer-events-none" />

      {/* Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(ellipse, rgba(31, 214, 255, 0.08) 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none" style={{ background: 'radial-gradient(ellipse, rgba(0, 255, 157, 0.06) 0%, transparent 70%)' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8 items-center">
          {/* Left Content — 3 cols */}
          <div className="lg:col-span-3 space-y-8">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border" style={{ background: 'rgba(0, 255, 157, 0.06)', borderColor: 'rgba(0, 255, 157, 0.25)' }}>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#00FF9D' }} />
              <span className="text-sm font-medium" style={{ color: '#00FF9D' }}>247,000+ foydalanuvchi himoyalangan</span>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight" style={{ color: '#EAF6FF' }}>
                O'zbekistonda
                <br />
                <span className="gradient-text-cyber">raqamli firibgarlikdan</span>
                <br />
                <span style={{ color: '#EAF6FF' }}>himoya</span>
              </h1>
            </div>

            {/* Subheadline */}
            <p className="text-lg leading-relaxed max-w-xl" style={{ color: '#9BB5C9' }}>
              CyberSafe-UZ soxta qo'ng'iroqlar, bank nomidan firibgarlik va phishing hujumlaridan AI yordamida real vaqtda himoya qiladi. Har bir raqam tekshiriladi.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/sign-up-login-screen"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-base transition-all duration-200 neon-glow"
                style={{ background: 'linear-gradient(135deg, #1FD6FF 0%, #00C2FF 100%)', color: '#030712' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                Bepul Boshlash
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-base transition-all duration-200 border"
                style={{ borderColor: 'rgba(31, 214, 255, 0.25)', color: '#9BB5C9', background: 'rgba(31, 214, 255, 0.04)' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(31, 214, 255, 0.5)'; e.currentTarget.style.color = '#EAF6FF'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(31, 214, 255, 0.25)'; e.currentTarget.style.color = '#9BB5C9'; }}
              >
                Qanday Ishlaydi
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            {/* Trust Signals */}
            <div className="flex flex-wrap gap-6 pt-2">
              {[
                { icon: '🔒', text: 'AES-256 shifrlangan' },
                { icon: '⚡', text: 'Real vaqtli himoya' },
                { icon: '🤖', text: 'AI yordamchi' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-base">{item.icon}</span>
                  <span className="text-sm" style={{ color: '#6E8399' }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual — 2 cols */}
          <div className="lg:col-span-2 flex items-center justify-center">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80">
              {/* Outer Ring */}
              <div className="absolute inset-0 rounded-full border opacity-20 animate-spin" style={{ borderColor: '#1FD6FF', animationDuration: '20s' }} />
              {/* Middle Ring */}
              <div className="absolute inset-6 rounded-full border opacity-30 animate-spin" style={{ borderColor: '#00FF9D', animationDuration: '15s', animationDirection: 'reverse' }} />
              {/* Inner Ring */}
              <div className="absolute inset-12 rounded-full border opacity-40" style={{ borderColor: 'rgba(31, 214, 255, 0.5)' }} />

              {/* Expanding Ring Animations */}
              <div className="absolute inset-0 rounded-full border opacity-20" style={{ borderColor: '#1FD6FF', animation: 'ring-expand 3s ease-out infinite' }} />
              <div className="absolute inset-0 rounded-full border opacity-20" style={{ borderColor: '#1FD6FF', animation: 'ring-expand 3s ease-out infinite 1.5s' }} />

              {/* Center Shield */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-28 h-28 rounded-2xl flex items-center justify-center neon-glow" style={{ background: 'linear-gradient(135deg, rgba(31, 214, 255, 0.15) 0%, rgba(0, 255, 157, 0.1) 100%)', border: '1px solid rgba(31, 214, 255, 0.3)' }}>
                  <CyberSafeLogo variant="icon" size={56} />
                </div>
              </div>

              {/* Floating Threat Indicators */}
              {[
                { top: '5%', left: '70%', color: '#FF4D5E', label: 'Bloklandi', delay: '0s' },
                { top: '75%', left: '5%', color: '#FFC857', label: 'Shubhali', delay: '0.5s' },
                { top: '15%', left: '-5%', color: '#00FF9D', label: 'Xavfsiz', delay: '1s' },
              ].map((dot, i) => (
                <div
                  key={i}
                  className="absolute flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold"
                  style={{
                    top: dot.top,
                    left: dot.left,
                    background: `rgba(${dot.color === '#FF4D5E' ? '255,77,94' : dot.color === '#FFC857' ? '255,200,87' : '0,255,157'}, 0.12)`,
                    border: `1px solid ${dot.color}40`,
                    color: dot.color,
                    animation: `float 6s ease-in-out infinite ${dot.delay}`,
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: dot.color }} />
                  {dot.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none" style={{ background: 'linear-gradient(to bottom, transparent, #030712)' }} />
    </section>
  );
}