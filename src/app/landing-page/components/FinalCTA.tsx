'use client';
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import CyberSafeLogo from '@/components/ui/CyberSafeLogo';

export default function FinalCTA() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number; color: string }[] = [];
    const colors = ['rgba(31,214,255,', 'rgba(0,255,157,'];
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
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
        ctx.fillStyle = `${p.color}${p.opacity})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #07111F 0%, #030712 100%)' }}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
      <div className="absolute inset-0 cyber-grid-bg opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] pointer-events-none" style={{ background: 'radial-gradient(ellipse, rgba(31,214,255,0.08) 0%, transparent 70%)' }} />

      <div className="max-w-4xl mx-auto relative text-center space-y-10">
        {/* Logo */}
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center neon-glow" style={{ background: 'linear-gradient(135deg, rgba(31,214,255,0.15) 0%, rgba(0,255,157,0.1) 100%)', border: '1px solid rgba(31,214,255,0.3)' }}>
            <CyberSafeLogo variant="icon" size={44} />
          </div>
        </div>

        {/* Headline */}
        <div className="space-y-4">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight" style={{ color: '#EAF6FF' }}>
            Himoyangizni
            <br />
            <span className="gradient-text-cyber">bugun boshlang</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#9BB5C9' }}>
            Har kuni minglab O'zbek fuqarolari telefon firibgarligiga duchor bo'lmoqda. CyberSafe-UZ bilan o'zingizni va yaqinlaringizni himoya qiling.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/sign-up-login-screen"
            className="inline-flex items-center gap-2.5 px-10 py-4 rounded-xl font-bold text-base transition-all duration-200 neon-glow"
            style={{ background: 'linear-gradient(135deg, #1FD6FF 0%, #00C2FF 100%)', color: '#030712' }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            Bepul Himoyani Faollashtirish
          </Link>
          <Link
            href="/security-dashboard"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl font-semibold text-base transition-all duration-200 border"
            style={{ borderColor: 'rgba(0,255,157,0.3)', color: '#00FF9D', background: 'rgba(0,255,157,0.04)' }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(0,255,157,0.6)'; e.currentTarget.style.background = 'rgba(0,255,157,0.08)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(0,255,157,0.3)'; e.currentTarget.style.background = 'rgba(0,255,157,0.04)'; }}
          >
            Demo Ko'rish
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Trust Signals */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-2">
          {[
            { icon: '✓', text: 'Kredit karta talab qilinmaydi' },
            { icon: '🔒', text: 'AES-256 shifrlangan' },
            { icon: '⚡', text: 'Darhol faollashadi' },
            { icon: '🤖', text: 'AI himoya 24/7' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="text-sm" style={{ color: '#00FF9D' }}>{item.icon}</span>
              <span className="text-sm" style={{ color: '#6E8399' }}>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
