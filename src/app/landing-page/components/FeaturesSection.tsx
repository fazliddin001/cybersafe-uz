'use client';
import React from 'react';

const features = [
  {
    icon: '🤖',
    title: 'AI Aniqlash Tizimi',
    description: 'Sun\'iy intellekt har bir qo\'ng\'iroqni 98.7% aniqlikda tahlil qiladi. Scam ehtimoli real vaqtda ko\'rsatiladi.',
    span: 'col-span-2 row-span-1',
    accent: '#1FD6FF',
    size: 'large',
  },
  {
    icon: '🛡️',
    title: 'Real Vaqtli Bloklash',
    description: '500,000+ ma\'lum scam raqamlar bazasi. Har kuni yangilanadi.',
    span: 'col-span-1 row-span-1',
    accent: '#00FF9D',
    size: 'medium',
  },
  {
    icon: '🏦',
    title: 'Bank Integratsiyasi Tayyor',
    description: 'O\'zbekistondagi barcha litsenziyalangan banklar bilan ishlashga tayyor modulli arxitektura.',
    span: 'col-span-1 row-span-2',
    accent: '#FFC857',
    size: 'tall',
  },
  {
    icon: '📊',
    title: 'Xavf Tahlili',
    description: 'Har bir raqam uchun batafsil xavf hisoboti va AI tavsiyalari.',
    span: 'col-span-1 row-span-1',
    accent: '#1FD6FF',
    size: 'medium',
  },
  {
    icon: '🔔',
    title: 'Zudlik bilan Ogohlantirish',
    description: 'Xavfli qo\'ng\'iroq aniqlanganda darhol bildirishnoma.',
    span: 'col-span-1 row-span-1',
    accent: '#FF4D5E',
    size: 'medium',
  },
  {
    icon: '📚',
    title: 'Xavfsizlik Ta\'limi',
    description: 'Phishing, soxta bank qo\'ng\'iroqlari va ijtimoiy muhandislik haqida amaliy bilimlar.',
    span: 'col-span-2 row-span-1',
    accent: '#00FF9D',
    size: 'wide',
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: 'linear-gradient(180deg, #030712 0%, #07111F 100%)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider" style={{ background: 'rgba(31, 214, 255, 0.08)', border: '1px solid rgba(31, 214, 255, 0.2)', color: '#1FD6FF' }}>
            Imkoniyatlar
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: '#EAF6FF' }}>
            Qanday himoya qilamiz
          </h2>
          <p className="text-lg max-w-2xl" style={{ color: '#9BB5C9' }}>
            Zamonaviy AI va crowd-sourced threat intelligence orqali sizni har qanday raqamli tahdiddan himoya qilamiz.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-auto">
          {features?.map((feature, index) => (
            <div
              key={`feature-${index}`}
              className={`relative rounded-2xl p-6 transition-all duration-300 group overflow-hidden scanner-line ${
                feature?.size === 'large' ? 'sm:col-span-2' :
                feature?.size === 'tall' ? 'row-span-2' :
                feature?.size === 'wide' ? 'sm:col-span-2' : ''
              }`}
              style={{
                background: 'rgba(10, 22, 40, 0.7)',
                backdropFilter: 'blur(16px)',
                border: `1px solid rgba(${feature?.accent === '#1FD6FF' ? '31,214,255' : feature?.accent === '#00FF9D' ? '0,255,157' : feature?.accent === '#FFC857' ? '255,200,87' : '255,77,94'}, 0.1)`,
              }}
              onMouseEnter={(e) => {
                const el = e?.currentTarget;
                el.style.borderColor = `rgba(${feature?.accent === '#1FD6FF' ? '31,214,255' : feature?.accent === '#00FF9D' ? '0,255,157' : feature?.accent === '#FFC857' ? '255,200,87' : '255,77,94'}, 0.35)`;
                el.style.transform = 'translateY(-2px)';
                el.style.boxShadow = `0 0 30px rgba(${feature?.accent === '#1FD6FF' ? '31,214,255' : feature?.accent === '#00FF9D' ? '0,255,157' : feature?.accent === '#FFC857' ? '255,200,87' : '255,77,94'}, 0.1)`;
              }}
              onMouseLeave={(e) => {
                const el = e?.currentTarget;
                el.style.borderColor = `rgba(${feature?.accent === '#1FD6FF' ? '31,214,255' : feature?.accent === '#00FF9D' ? '0,255,157' : feature?.accent === '#FFC857' ? '255,200,87' : '255,77,94'}, 0.1)`;
                el.style.transform = 'translateY(0)';
                el.style.boxShadow = 'none';
              }}
            >
              {/* Ambient glow */}
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `radial-gradient(ellipse, ${feature?.accent}15 0%, transparent 70%)` }} />

              {/* Icon */}
              <div className="text-3xl mb-4">{feature?.icon}</div>

              {/* Title */}
              <h3 className="text-lg font-semibold mb-2" style={{ color: '#EAF6FF' }}>
                {feature?.title}
              </h3>

              {/* Description */}
              <p className="text-sm leading-relaxed" style={{ color: '#9BB5C9' }}>
                {feature?.description}
              </p>

              {/* Accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${feature?.accent}40, transparent)` }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}