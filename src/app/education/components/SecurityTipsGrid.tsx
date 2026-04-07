'use client';
import React, { useState } from 'react';

interface SecurityTip {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  readTime: number;
  icon: string;
  tags: string[];
  isBookmarked?: boolean;
}

const SECURITY_TIPS: SecurityTip[] = [
  { id: 't1', title: "Noma'lum raqamlardan ehtiyot bo'ling", description: "Noma'lum raqamdan kelgan qo'ng'iroqlarga javob bermang. Agar muhim bo'lsa, ular SMS qoldiradilar. Hech qachon orqaga qo'ng'iroq qilmang — bu premium raqam bo'lishi mumkin.", category: 'phone_safety', difficulty: 'beginner', readTime: 2, icon: '📵', tags: ["qo'ng'iroq", "noma'lum", 'xavfsizlik'] },
  { id: 't2', title: "Bank xodimi hech qachon PIN so'ramaydi", description: "Haqiqiy bank xodimlari hech qachon sizdan PIN kod, CVV, SMS tasdiqlash kodi yoki karta raqamini so'ramaydi. Bunday so'rov kelsa — bu 100% firibgarlik.", category: 'bank_security', difficulty: 'beginner', readTime: 2, icon: '🏦', tags: ['bank', 'pin', 'firibgarlik'] },
  { id: 't3', title: 'Kuchli parol yarating', description: "Har bir hisob uchun alohida, kamida 12 belgidan iborat parol ishlating. Katta va kichik harflar, raqamlar va belgilarni qo'shing. Parol menejeridan foydalaning.", category: 'password_security', difficulty: 'beginner', readTime: 3, icon: '🔐', tags: ['parol', 'xavfsizlik', 'hisob'] },
  { id: 't4', title: 'Phishing havolalarini aniqlash', description: "SMS yoki email orqali kelgan havolalarga kirmang. Havola manzilini diqqat bilan tekshiring: 'bank.uz' va 'bank-uz.com' — boshqa saytlar. Rasmiy saytlar HTTPS bilan boshlanadi.", category: 'phishing_awareness', difficulty: 'intermediate', readTime: 4, icon: '🎣', tags: ['phishing', 'havola', 'email'] },
  { id: 't5', title: "Ikki bosqichli tasdiqlash (2FA)", description: "Barcha muhim hisoblaringizda ikki bosqichli tasdiqlashni yoqing. Bu hisob o'g'irlanishiga qarshi eng kuchli himoya. Google Authenticator yoki SMS orqali sozlang.", category: 'password_security', difficulty: 'intermediate', readTime: 5, icon: '🔑', tags: ['2FA', 'tasdiqlash', 'hisob'] },
  { id: 't6', title: "Ijtimoiy muhandislik hujumlarini tanib oling", description: "Firibgarlar sizni shoshiltiradi, qo'rqitadi yoki ishontiradi. 'Hisobingiz bloklanadi', 'Yutib oldingiz', 'Zudlik bilan' — bu manipulyatsiya belgilari. Hech qachon shoshilmang.", category: 'social_engineering', difficulty: 'intermediate', readTime: 4, icon: '🧠', tags: ['manipulyatsiya', 'psixologiya', 'firibgarlik'] },
  { id: 't7', title: "Rasmiy bank raqamlarini saqlang", description: "O'zbekistondagi asosiy bank raqamlari: Kapitalbank 1500, Ipoteka bank 1007, Hamkorbank 1217. Bu raqamlarni telefoningizga saqlang va faqat shu raqamlarga qo'ng'iroq qiling.", category: 'bank_security', difficulty: 'beginner', readTime: 2, icon: '📞', tags: ['bank', 'raqam', "qo'ng'iroq"] },
  { id: 't8', title: "Ilovalarni faqat rasmiy do'konlardan yuklab oling", description: "Ilovalarni faqat Google Play yoki App Store orqali yuklab oling. Noma'lum manbalardan yuklab olingan ilovalar ma'lumotlaringizni o'g'irlashi mumkin.", category: 'digital_hygiene', difficulty: 'beginner', readTime: 2, icon: '📲', tags: ['ilova', 'yuklab olish', 'xavfsizlik'] },
  { id: 't9', title: "SMS phishing (Smishing) hujumlari", description: "SMS orqali kelgan 'Siz yutib oldingiz' yoki 'Hisobingiz bloklanadi' xabarlari — bu smishing. Havolaga kirmang, raqamga qo'ng'iroq qilmang. Xabarni o'chiring.", category: 'phishing_awareness', difficulty: 'beginner', readTime: 3, icon: '💬', tags: ['SMS', 'smishing', 'phishing'] },
  { id: 't10', title: "Shaxsiy ma'lumotlarni ijtimoiy tarmoqlarda cheklang", description: "Tug'ilgan kun, manzil, telefon raqam va moliyaviy ma'lumotlarni ijtimoiy tarmoqlarda oshkor qilmang. Firibgarlar bu ma'lumotlardan foydalanib, sizga ishonchli ko'rinishga harakat qiladi.", category: 'phone_safety', difficulty: 'intermediate', readTime: 3, icon: '👤', tags: ['ijtimoiy tarmoq', 'maxfiylik', "ma'lumot"] },
  { id: 't11', title: "Bank kartangizni himoya qiling", description: "Karta raqami, muddati va CVV kodini hech kimga bermang. Onlayn xarid qilganda faqat ishonchli saytlardan foydalaning. Virtual karta yaratish imkoniyatidan foydalaning.", category: 'bank_security', difficulty: 'intermediate', readTime: 4, icon: '💳', tags: ['karta', 'CVV', 'onlayn xarid'] },
  { id: 't12', title: "Shubhali qo'ng'iroqlarni hisobot qiling", description: "Scam qo'ng'iroq qabul qilsangiz, CyberSafe-UZ orqali hisobot qiling. Sizning hisobotingiz boshqa foydalanuvchilarni himoya qiladi va AI modelini yaxshilaydi.", category: 'phone_safety', difficulty: 'beginner', readTime: 1, icon: '🚩', tags: ['hisobot', 'jamiyat', 'himoya'] },
];

const categoryColors: Record<string, { color: string; bg: string; border: string }> = {
  phone_safety: { color: '#00FF9D', bg: 'rgba(0, 255, 157, 0.08)', border: 'rgba(0, 255, 157, 0.2)' },
  bank_security: { color: '#FFC857', bg: 'rgba(255, 200, 87, 0.08)', border: 'rgba(255, 200, 87, 0.2)' },
  phishing_awareness: { color: '#FF4D5E', bg: 'rgba(255, 77, 94, 0.08)', border: 'rgba(255, 77, 94, 0.2)' },
  password_security: { color: '#1FD6FF', bg: 'rgba(31, 214, 255, 0.08)', border: 'rgba(31, 214, 255, 0.2)' },
  social_engineering: { color: '#FFC857', bg: 'rgba(255, 200, 87, 0.08)', border: 'rgba(255, 200, 87, 0.2)' },
  digital_hygiene: { color: '#00FF9D', bg: 'rgba(0, 255, 157, 0.08)', border: 'rgba(0, 255, 157, 0.2)' },
};

const difficultyLabels: Record<string, { label: string; color: string }> = {
  beginner: { label: "Boshlang'ich", color: '#00FF9D' },
  intermediate: { label: "O'rta", color: '#FFC857' },
  advanced: { label: "Ilg'or", color: '#FF4D5E' },
};

export default function SecurityTipsGrid() {
  const [bookmarked, setBookmarked] = useState<Set<string>>(new Set());

  const toggleBookmark = (id: string) => {
    setBookmarked(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold" style={{ color: '#EAF6FF' }}>Xavfsizlik Maslahatlari</h2>
        <span className="text-sm" style={{ color: '#6E8399' }}>{SECURITY_TIPS.length} ta maslahat</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {SECURITY_TIPS.map((tip) => {
          const catCfg = categoryColors[tip.category] || categoryColors.phone_safety;
          const diffCfg = difficultyLabels[tip.difficulty];
          const isBookmarked = bookmarked.has(tip.id);

          return (
            <div
              key={tip.id}
              className="rounded-xl p-5 flex flex-col gap-4 transition-all duration-300 group"
              style={{
                background: 'rgba(10, 22, 40, 0.7)',
                backdropFilter: 'blur(16px)',
                border: `1px solid ${catCfg.border}`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = `0 8px 24px rgba(0,0,0,0.3), 0 0 20px ${catCfg.color}10`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: catCfg.bg, border: `1px solid ${catCfg.border}` }}>
                  {tip.icon}
                </div>
                <button
                  onClick={() => toggleBookmark(tip.id)}
                  className="p-1.5 rounded-lg transition-colors flex-shrink-0"
                  style={{ color: isBookmarked ? '#1FD6FF' : '#6E8399' }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill={isBookmarked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                    <path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
                  </svg>
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 space-y-2">
                <h3 className="font-semibold text-sm leading-snug" style={{ color: '#EAF6FF' }}>{tip.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: '#9BB5C9' }}>{tip.description}</p>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: 'rgba(31, 214, 255, 0.06)' }}>
                <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ background: `${diffCfg.color}15`, color: diffCfg.color, border: `1px solid ${diffCfg.color}30` }}>
                  {diffCfg.label}
                </span>
                <span className="text-xs" style={{ color: '#6E8399' }}>⏱ {tip.readTime} daqiqa</span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1">
                {tip.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(31, 214, 255, 0.05)', color: '#6E8399', border: '1px solid rgba(31, 214, 255, 0.08)' }}>
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
