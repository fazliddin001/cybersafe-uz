'use client';
import React, { useState } from 'react';

const faqs = [
  {
    q: 'CyberSafe-UZ qanday ishlaydi?',
    a: 'CyberSafe-UZ kiruvchi qo\'ng\'iroqlarni AI yordamida tahlil qiladi. Raqam ma\'lum scam bazasida bo\'lsa yoki shubhali xatti-harakat aniqlansa, darhol ogohlantirish yuboriladi. Foydalanuvchi bloklash yoki o\'tkazib yuborish qarorini qabul qiladi.',
  },
  {
    q: 'Bu ilova haqiqatan ham real qo\'ng\'iroqlarni bloklaydi?',
    a: 'Veb versiyada qo\'ng\'iroqlarni to\'g\'ridan-to\'g\'ri bloklash imkoni yo\'q — bu faqat mobil ilovada mumkin. Hozirgi veb demo simulyatsiya rejimida ishlaydi. Haqiqiy bloklash uchun kelajakdagi Android/iOS ilovasi kerak bo\'ladi.',
  },
  {
    q: 'Mening telefon raqamim xavfsizmi?',
    a: 'Ha. Barcha ma\'lumotlar AES-256 bilan shifrlangan. Raqamingiz uchinchi shaxslarga berilmaydi. Faqat xavfsizlik tahlili uchun ishlatiladi.',
  },
  {
    q: 'Qaysi banklar bilan ishlaydi?',
    a: 'Hozirda bank integratsiyasi demo arxitektura bosqichida. Haqiqiy integratsiya rasmiy API shartnomalar va Markaziy Bank ruxsatini talab qiladi. Kelajakda O\'zbekistondagi barcha litsenziyalangan banklar bilan ishlash rejalashtirilgan.',
  },
  {
    q: 'AI qanchalik aniq aniqlaydi?',
    a: 'Demo ma\'lumotlarga ko\'ra 98.7% aniqlik. Haqiqiy muhitda aniqlik foydalanuvchilar hisobotlari va ma\'lumotlar bazasi yangilanishiga bog\'liq. Biz doimo modelni takomillashtirmoqdamiz.',
  },
  {
    q: 'Bepul versiyada nima bor?',
    a: 'Bepul versiyada asosiy himoya, 50 ta raqam tekshiruvi oyiga, AI tahlil va bildirishnomalar mavjud. Premium versiyada cheksiz tekshiruv, bank integratsiyasi va kengaytirilgan AI mavjud.',
  },
  {
    q: 'Mobil ilova qachon chiqadi?',
    a: 'Android va iOS ilovasi ishlab chiqilmoqda. Mobil ilova haqiqiy qo\'ng\'iroq monitoringi, real vaqtli bloklash va chuqur AI tahlilni qo\'llab-quvvatlaydi. Yangiliklar uchun ro\'yxatdan o\'ting.',
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 relative" style={{ background: 'linear-gradient(180deg, #030712 0%, #07111F 100%)' }}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider" style={{ background: 'rgba(31,214,255,0.08)', border: '1px solid rgba(31,214,255,0.2)', color: '#1FD6FF' }}>
            Ko'p So'raladigan Savollar
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: '#EAF6FF' }}>
            Savollaringizga javob
          </h2>
          <p className="text-base" style={{ color: '#9BB5C9' }}>
            CyberSafe-UZ haqida eng ko'p beriladigan savollar va to'liq javoblar.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-3">
          {faqs?.map((faq, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden transition-all duration-300"
              style={{
                background: open === i ? 'rgba(31,214,255,0.04)' : 'rgba(10,22,40,0.7)',
                border: `1px solid ${open === i ? 'rgba(31,214,255,0.25)' : 'rgba(31,214,255,0.08)'}`,
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left transition-colors"
              >
                <span className="text-sm font-semibold pr-4" style={{ color: open === i ? '#EAF6FF' : '#9BB5C9' }}>
                  {faq?.q}
                </span>
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300"
                  style={{
                    background: open === i ? 'rgba(31,214,255,0.15)' : 'rgba(31,214,255,0.06)',
                    transform: open === i ? 'rotate(45deg)' : 'rotate(0deg)',
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="2.5">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </div>
              </button>
              {open === i && (
                <div className="px-5 pb-5">
                  <div className="h-px mb-4" style={{ background: 'rgba(31,214,255,0.1)' }} />
                  <p className="text-sm leading-relaxed" style={{ color: '#9BB5C9' }}>{faq?.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
