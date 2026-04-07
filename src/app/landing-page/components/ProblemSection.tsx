'use client';
import React, { useEffect, useRef, useState } from 'react';

const problems = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .84h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
    title: 'Soxta Bank Qo\'ng\'iroqlari',
    description: 'Firibgarlar bank xodimi sifatida qo\'ng\'iroq qilib, shaxsiy ma\'lumotlar va OTP kodlarni o\'g\'irlaydi.',
    stat: '73%',
    statLabel: 'firibgarliklar telefon orqali',
    accent: '#FF4D5E',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: 'Phishing SMS Hujumlari',
    description: 'Soxta havolalar orqali bank sahifalarini taqlid qilib, login va parollarni o\'g\'irlash.',
    stat: '2.4M',
    statLabel: 'SMS hujum O\'zbekistonda (2023)',
    accent: '#FFC857',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
    title: 'Ijtimoiy Muhandislik',
    description: 'Psixologik manipulyatsiya orqali foydalanuvchilarni o\'z xohishi bilan ma\'lumot berishga majburlash.',
    stat: '89%',
    statLabel: 'hujumlar insoniy zaiflikdan',
    accent: '#FF4D5E',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
    title: 'Noma\'lum Raqamlar Xavfi',
    description: 'Bitta qo\'ng\'iroq orqali bank hisobini bo\'shatish mumkin. Ko\'pchilik bu xavfdan bexabar.',
    stat: '₽47M',
    statLabel: 'o\'rtacha yo\'qotish bir hujumda',
    accent: '#FFC857',
  },
];

export default function ProblemSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref?.current) observer?.observe(ref?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="problem" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #030712 0%, #0A0A14 100%)' }}>
      {/* Background accent */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,77,94,0.4), transparent)' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none" style={{ background: 'radial-gradient(ellipse, rgba(255,77,94,0.04) 0%, transparent 70%)' }} />
      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider" style={{ background: 'rgba(255, 77, 94, 0.08)', border: '1px solid rgba(255, 77, 94, 0.25)', color: '#FF4D5E' }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#FF4D5E' }} />
            Muammo
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight" style={{ color: '#EAF6FF' }}>
            Raqamli tahdidlar
            <br />
            <span style={{ background: 'linear-gradient(135deg, #FF4D5E 0%, #FF8C00 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              haqiqiy va o'sib bormoqda
            </span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#9BB5C9' }}>
            O'zbekistonda har yili minglab odamlar telefon firibgarligi qurboniga aylanadi. Ular ko'pincha hech narsa bilmaydi.
          </p>
        </div>

        {/* Problem Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {problems?.map((problem, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-6 overflow-hidden transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{
                background: 'rgba(10, 8, 16, 0.8)',
                backdropFilter: 'blur(16px)',
                border: `1px solid rgba(${problem?.accent === '#FF4D5E' ? '255,77,94' : '255,200,87'}, 0.12)`,
                transitionDelay: `${index * 100}ms`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = `rgba(${problem?.accent === '#FF4D5E' ? '255,77,94' : '255,200,87'}, 0.35)`;
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = `0 20px 40px rgba(0,0,0,0.4), 0 0 30px rgba(${problem?.accent === '#FF4D5E' ? '255,77,94' : '255,200,87'}, 0.08)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = `rgba(${problem?.accent === '#FF4D5E' ? '255,77,94' : '255,200,87'}, 0.12)`;
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: `rgba(${problem?.accent === '#FF4D5E' ? '255,77,94' : '255,200,87'}, 0.1)`, border: `1px solid ${problem?.accent}25`, color: problem?.accent }}>
                {problem?.icon}
              </div>

              {/* Stat */}
              <div className="text-2xl font-bold font-mono mb-1" style={{ color: problem?.accent }}>
                {problem?.stat}
              </div>
              <div className="text-xs mb-4" style={{ color: '#6E8399' }}>{problem?.statLabel}</div>

              {/* Title */}
              <h3 className="text-base font-semibold mb-2" style={{ color: '#EAF6FF' }}>{problem?.title}</h3>

              {/* Description */}
              <p className="text-sm leading-relaxed" style={{ color: '#9BB5C9' }}>{problem?.description}</p>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${problem?.accent}40, transparent)` }} />
            </div>
          ))}
        </div>

        {/* Bottom CTA hint */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl" style={{ background: 'rgba(255,77,94,0.06)', border: '1px solid rgba(255,77,94,0.15)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF4D5E" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <span className="text-sm" style={{ color: '#9BB5C9' }}>
              CyberSafe-UZ bu tahdidlarning <span style={{ color: '#00FF9D', fontWeight: 600 }}>barchasidan</span> himoya qiladi
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
