'use client';
import React from 'react';

const steps = [
  {
    number: '01',
    title: 'Ro\'yxatdan O\'ting',
    description: 'Telefon raqamingiz bilan 60 soniyada ro\'yxatdan o\'ting. OTP orqali tasdiqlang. Himoya darhol faollashadi.',
    icon: '📱',
    accent: '#1FD6FF',
  },
  {
    number: '02',
    title: 'AI Skanerlaydi',
    description: 'Har bir kiruvchi qo\'ng\'iroq AI tomonidan tekshiriladi. Xavf darajasi, scam turi va tavsiyalar real vaqtda ko\'rsatiladi.',
    icon: '🔍',
    accent: '#00FF9D',
  },
  {
    number: '03',
    title: 'Siz Qaror Qilasiz',
    description: 'AI tavsiya beradi, lekin oxirgi qaror sizniki. Bloklash, ruxsat berish yoki hisobot qilish — bir tugma.',
    icon: '✋',
    accent: '#FFC857',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: 'linear-gradient(180deg, #07111F 0%, #0A1628 100%)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider" style={{ background: 'rgba(0, 255, 157, 0.08)', border: '1px solid rgba(0, 255, 157, 0.2)', color: '#00FF9D' }}>
            Jarayon
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: '#EAF6FF' }}>
            Qanday Ishlaydi
          </h2>
          <p className="text-lg max-w-2xl" style={{ color: '#9BB5C9' }}>
            Uch oddiy qadam bilan to'liq himoyaga ega bo'ling. Hech qanday texnik bilim talab qilinmaydi.
          </p>
        </div>

        {/* Horizontal Step Flow */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(31, 214, 255, 0.3) 20%, rgba(0, 255, 157, 0.3) 50%, rgba(255, 200, 87, 0.3) 80%, transparent)' }} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {steps?.map((step, index) => (
              <div key={`step-${index}`} className="relative group">
                {/* Step Card */}
                <div
                  className="rounded-2xl p-8 transition-all duration-300 overflow-hidden scanner-line"
                  style={{
                    background: 'rgba(10, 22, 40, 0.7)',
                    backdropFilter: 'blur(16px)',
                    border: `1px solid rgba(${step?.accent === '#1FD6FF' ? '31,214,255' : step?.accent === '#00FF9D' ? '0,255,157' : '255,200,87'}, 0.12)`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.borderColor = `rgba(${step?.accent === '#1FD6FF' ? '31,214,255' : step?.accent === '#00FF9D' ? '0,255,157' : '255,200,87'}, 0.4)`;
                    e.currentTarget.style.boxShadow = `0 20px 40px rgba(0,0,0,0.3), 0 0 30px rgba(${step?.accent === '#1FD6FF' ? '31,214,255' : step?.accent === '#00FF9D' ? '0,255,157' : '255,200,87'}, 0.1)`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = `rgba(${step?.accent === '#1FD6FF' ? '31,214,255' : step?.accent === '#00FF9D' ? '0,255,157' : '255,200,87'}, 0.12)`;
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {/* Step Number + Icon Row */}
                  <div className="flex items-center justify-between mb-6">
                    {/* Step Number */}
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-sm" style={{ background: `rgba(${step?.accent === '#1FD6FF' ? '31,214,255' : step?.accent === '#00FF9D' ? '0,255,157' : '255,200,87'}, 0.1)`, border: `1px solid ${step?.accent}30`, color: step?.accent }}>
                      {step?.number}
                    </div>
                    {/* Icon */}
                    <div className="text-3xl">{step?.icon}</div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold mb-3" style={{ color: '#EAF6FF' }}>
                    {step?.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm leading-relaxed" style={{ color: '#9BB5C9' }}>
                    {step?.description}
                  </p>

                  {/* Bottom accent */}
                  <div className="absolute bottom-0 left-6 right-6 h-px" style={{ background: `linear-gradient(90deg, transparent, ${step?.accent}50, transparent)` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}