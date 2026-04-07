'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import CyberSafeLogo from '@/components/ui/CyberSafeLogo';

export default function LandingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'glass-card border-b border-white/8 shadow-glass' 
        : 'bg-transparent border-b border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <CyberSafeLogo variant="primary" size={30} />
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: 'Imkoniyatlar', href: '#features' },
            { label: 'Qanday ishlaydi', href: '#how-it-works' },
            { label: 'Banklar', href: '#bank-readiness' },
            { label: 'Xavfsizlik', href: '#trust' },
            { label: 'FAQ', href: '#faq' },
          ]?.map((item) => (
            <a
              key={item?.href}
              href={item?.href}
              className="text-sm font-medium transition-colors duration-200"
              style={{ color: '#9BB5C9' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#EAF6FF')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#9BB5C9')}
            >
              {item?.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Link
            href="/sign-up-login-screen"
            className="hidden sm:block px-4 py-1.5 text-sm font-medium transition-colors duration-200"
            style={{ color: '#9BB5C9' }}
          >
            Kirish
          </Link>
          <Link
            href="/sign-up-login-screen"
            className="px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 neon-glow"
            style={{
              background: 'linear-gradient(135deg, #1FD6FF 0%, #00C2FF 100%)',
              color: '#030712',
            }}
          >
            Boshlash
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg transition-colors"
            style={{ color: '#9BB5C9' }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M3 12h18M3 6h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden glass-card border-t border-white/8 px-4 py-4 space-y-1">
          {[
            { label: 'Imkoniyatlar', href: '#features' },
            { label: 'Qanday ishlaydi', href: '#how-it-works' },
            { label: 'Banklar', href: '#bank-readiness' },
            { label: 'Xavfsizlik', href: '#trust' },
            { label: 'FAQ', href: '#faq' },
          ]?.map((item) => (
            <a
              key={item?.href}
              href={item?.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
              style={{ color: '#9BB5C9' }}
            >
              {item?.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}