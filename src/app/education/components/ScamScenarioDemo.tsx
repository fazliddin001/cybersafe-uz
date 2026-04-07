'use client';
import React, { useState, useEffect, useRef, useCallback } from 'react';

interface ScamStep {
  type: 'call' | 'sms' | 'otp' | 'warning' | 'ai' | 'safe';
  title: string;
  content: string;
  subtext?: string;
  highlight?: 'red' | 'yellow' | 'cyan' | 'green';
  duration: number;
}

interface ScamScenario {
  id: string;
  title: string;
  titleUz: string;
  subtitle: string;
  callerName: string;
  callerNumber: string;
  redFlags: string[];
  neverShare: string[];
  safeAction: string;
  dangerLevel: 'high' | 'critical';
  steps: ScamStep[];
}

const scenarios: ScamScenario[] = [
  {
    id: 'fake-bank-otp',
    title: 'Soxta bank vakili — OTP so\'rovi',
    titleUz: 'Soxta Bank Vakili',
    subtitle: 'Fake bank representative asking for OTP',
    callerName: 'Kapitalbank Xavfsizlik',
    callerNumber: '+998 71 200 00 00',
    dangerLevel: 'critical',
    redFlags: [
      'Bank hech qachon OTP so\'ramaydi',
      'Shoshilinch va bosimli gapirish',
      'Noma\'lum raqamdan qo\'ng\'iroq',
    ],
    neverShare: ['OTP kodi', 'Karta raqami', 'CVV kodi', 'PIN kod'],
    safeAction: 'Qo\'ng\'iroqni tugatib, bankingizning rasmiy raqamiga o\'zingiz qo\'ng\'iroq qiling',
    steps: [
      { type: 'call', title: 'Kiruvchi qo\'ng\'iroq', content: 'Kapitalbank Xavfsizlik', subtext: '+998 71 200 00 00', highlight: 'red', duration: 2000 },
      { type: 'warning', title: '⚠️ Qizil bayroq', content: '"Hisobingiz xavf ostida! Hozir tasdiqlang!"', subtext: 'Shoshilinch bosim — klassik firibgarlik taktikasi', highlight: 'yellow', duration: 2500 },
      { type: 'otp', title: 'OTP So\'rovi', content: 'SMS orqali kelgan 6 xonali kodni ayting', subtext: 'HECH QACHON aytmang!', highlight: 'red', duration: 2500 },
      { type: 'ai', title: '🤖 CyberSafe AI Aniqladi', content: 'Bu raqam 847 ta shikoyatda qayd etilgan', subtext: 'Firibgarlik ehtimoli: 97%', highlight: 'cyan', duration: 2000 },
      { type: 'safe', title: '✅ Xavfsiz Harakat', content: 'Qo\'ng\'iroqni tugatib, bankga rasmiy raqamdan murojaat qiling', subtext: 'Kapitalbank: 1300', highlight: 'green', duration: 3000 },
    ],
  },
  {
    id: 'urgency-scam',
    title: 'Shoshilinch bosim — "Hozir tasdiqlang!"',
    titleUz: 'Shoshilinch Firibgarlik',
    subtitle: 'Urgency-based scam with time pressure',
    callerName: 'Soliq Inspeksiyasi',
    callerNumber: '+998 90 999 88 77',
    dangerLevel: 'critical',
    redFlags: [
      '"Hozir tasdiqlang, aks holda blok bo\'ladi"',
      'Vaqt bosimi va qo\'rqitish',
      'Rasmiy idora nomidan qo\'ng\'iroq',
    ],
    neverShare: ['Shaxsiy ma\'lumotlar', 'Bank rekvizitlari', 'Parol', 'Passport ma\'lumotlari'],
    safeAction: 'Hech qachon shoshilmang. Rasmiy veb-saytdan tekshiring yoki shaxsan boring',
    steps: [
      { type: 'call', title: 'Kiruvchi qo\'ng\'iroq', content: 'Soliq Inspeksiyasi', subtext: 'Rasmiy idora nomidan', highlight: 'red', duration: 2000 },
      { type: 'warning', title: '⏱️ Vaqt Bosimi', content: '"5 daqiqa ichida to\'lamang — hisobingiz bloklanadi!"', subtext: 'Countdown bosimi — firibgarlik belgisi', highlight: 'red', duration: 3000 },
      { type: 'warning', title: '😨 Qo\'rqitish Taktikasi', content: '"Jinoyat ishi ochiladi, politsiya keladi!"', subtext: 'Qo\'rquv orqali boshqarish — manipulyatsiya', highlight: 'yellow', duration: 2500 },
      { type: 'ai', title: '🤖 CyberSafe AI Aniqladi', content: 'Shoshilinch bosim + qo\'rqitish = firibgarlik', subtext: 'Rasmiy idoralar bunday qo\'ng\'iroq qilmaydi', highlight: 'cyan', duration: 2000 },
      { type: 'safe', title: '✅ Xavfsiz Harakat', content: 'Shoshilmang. Rasmiy veb-saytni tekshiring', subtext: 'soliq.uz yoki shaxsan boring', highlight: 'green', duration: 3000 },
    ],
  },
  {
    id: 'sms-phishing',
    title: 'SMS fishing — Shubhali havola',
    titleUz: 'SMS Fishing',
    subtitle: 'SMS phishing link after a suspicious call',
    callerName: 'Uzcard Xizmati',
    callerNumber: '+998 93 456 78 90',
    dangerLevel: 'high',
    redFlags: [
      'Qo\'ng\'iroqdan keyin SMS havola kelishi',
      'Noto\'g\'ri domen nomi (uzcard-secure.ru)',
      'Shaxsiy ma\'lumot so\'rash',
    ],
    neverShare: ['Karta ma\'lumotlari', 'Parol', 'SMS kod', 'Shaxsiy raqam'],
    safeAction: 'Havolani bosmang. Rasmiy ilovadan yoki uzcard.uz saytidan kiring',
    steps: [
      { type: 'call', title: 'Kiruvchi qo\'ng\'iroq', content: 'Uzcard Xizmati', subtext: 'Kartangiz bloklandi deyishdi', highlight: 'red', duration: 2000 },
      { type: 'sms', title: '📩 SMS Keldi', content: 'Kartangizni tiklash uchun: uzcard-secure.ru/verify', subtext: 'Soxta havola — rasmiy emas!', highlight: 'red', duration: 2500 },
      { type: 'warning', title: '⚠️ Soxta Sayt', content: 'uzcard-secure.ru — rasmiy Uzcard domeni emas', subtext: 'Rasmiy: uzcard.uz', highlight: 'yellow', duration: 2500 },
      { type: 'ai', title: '🤖 CyberSafe AI Aniqladi', content: 'Fishing havola aniqlandi! Sayt soxta.', subtext: 'SSL sertifikati yo\'q, domen shubhali', highlight: 'cyan', duration: 2000 },
      { type: 'safe', title: '✅ Xavfsiz Harakat', content: 'Havolani bosmang. Uzcard ilovasini oching', subtext: 'Yoki 1234 raqamiga qo\'ng\'iroq qiling', highlight: 'green', duration: 3000 },
    ],
  },
  {
    id: 'verification-code',
    title: 'Shubhali tasdiqlash kodi so\'rovi',
    titleUz: 'Soxta Tasdiqlash',
    subtitle: 'Suspicious verification code request',
    callerName: 'Telegram Xavfsizlik',
    callerNumber: '+998 97 111 22 33',
    dangerLevel: 'high',
    redFlags: [
      'Telegram/WhatsApp nomidan qo\'ng\'iroq',
      'Hisobingizni tiklash bahonasi',
      'SMS tasdiqlash kodini so\'rash',
    ],
    neverShare: ['SMS tasdiqlash kodi', 'Parol', '2FA kodi', 'Backup kod'],
    safeAction: 'Hech kimga SMS kodni bermang. Ilovani rasmiy saytdan yuklab oling',
    steps: [
      { type: 'call', title: 'Kiruvchi qo\'ng\'iroq', content: 'Telegram Xavfsizlik Markazi', subtext: 'Hisobingiz xavf ostida', highlight: 'red', duration: 2000 },
      { type: 'sms', title: '📩 SMS Keldi', content: 'Telegram kod: 847291\nHech kimga bermang!', subtext: 'Bu sizning login kodingiz', highlight: 'yellow', duration: 2500 },
      { type: 'warning', title: '⚠️ Kod So\'raldi', content: '"SMS dagi 6 xonali kodni ayting"', subtext: 'Bu kod berilsa — hisob o\'g\'irlanadi!', highlight: 'red', duration: 2500 },
      { type: 'ai', title: '🤖 CyberSafe AI Aniqladi', content: 'Account takeover urinishi aniqlandi', subtext: 'Telegram hech qachon kod so\'ramaydi', highlight: 'cyan', duration: 2000 },
      { type: 'safe', title: '✅ Xavfsiz Harakat', content: 'Qo\'ng\'iroqni tugatib, 2FA ni yoqing', subtext: 'Hech kimga SMS kodni bermang', highlight: 'green', duration: 3000 },
    ],
  },
  {
    id: 'remote-access',
    title: 'Soxta texnik yordam — Masofaviy kirish',
    titleUz: 'Soxta Texnik Yordam',
    subtitle: 'Fake support / remote access request',
    callerName: 'Microsoft Texnik Yordam',
    callerNumber: '+998 71 333 44 55',
    dangerLevel: 'critical',
    redFlags: [
      'Kompyuteringizda virus bor deyishdi',
      'AnyDesk/TeamViewer o\'rnatishni so\'rashdi',
      'Rasmiy kompaniya nomidan qo\'ng\'iroq',
    ],
    neverShare: ['Masofaviy kirish', 'Parol', 'Bank ma\'lumotlari', 'Ekran nazorati'],
    safeAction: 'Hech qachon begonaga masofaviy kirish bermang. Dasturni o\'chiring',
    steps: [
      { type: 'call', title: 'Kiruvchi qo\'ng\'iroq', content: 'Microsoft Texnik Yordam', subtext: '"Kompyuteringizda xavfli virus bor"', highlight: 'red', duration: 2000 },
      { type: 'warning', title: '💻 Dastur O\'rnatish', content: '"AnyDesk dasturini yuklab oling"', subtext: 'Masofaviy kirish = to\'liq nazorat!', highlight: 'red', duration: 2500 },
      { type: 'warning', title: '🔓 Xavf: Masofaviy Kirish', content: 'Ular bank ilovangizni ko\'rishi mumkin', subtext: 'Barcha ma\'lumotlaringiz xavf ostida', highlight: 'red', duration: 2500 },
      { type: 'ai', title: '🤖 CyberSafe AI Aniqladi', content: 'Remote access scam aniqlandi!', subtext: 'Microsoft hech qachon bunday qo\'ng\'iroq qilmaydi', highlight: 'cyan', duration: 2000 },
      { type: 'safe', title: '✅ Xavfsiz Harakat', content: 'Qo\'ng\'iroqni tugatib, AnyDesk ni o\'chiring', subtext: 'Keyin antivirusni ishga tushiring', highlight: 'green', duration: 3000 },
    ],
  },
  {
    id: 'fear-financial',
    title: 'Qo\'rquv asosidagi moliyaviy firibgarlik',
    titleUz: 'Qo\'rquv Firibgarligi',
    subtitle: 'Social pressure / fear-based financial scam',
    callerName: 'Prokuratura Xodimi',
    callerNumber: '+998 71 244 00 00',
    dangerLevel: 'critical',
    redFlags: [
      'Prokuratura/politsiya nomidan qo\'ng\'iroq',
      '"Pul o\'tkazsangiz, ish yopiladi"',
      'Shoshilinch to\'lov talab qilish',
    ],
    neverShare: ['Pul o\'tkazmasi', 'Karta ma\'lumotlari', 'Shaxsiy ma\'lumotlar'],
    safeAction: 'Rasmiy idoralar telefon orqali pul so\'ramaydi. Shaxsan boring yoki advokat chaqiring',
    steps: [
      { type: 'call', title: 'Kiruvchi qo\'ng\'iroq', content: 'Prokuratura Xodimi', subtext: '"Siz jinoyat ishiga aralashgansiz"', highlight: 'red', duration: 2000 },
      { type: 'warning', title: '😱 Qo\'rqitish', content: '"Hibsga olinasiz! Faqat pul to\'lash orqali hal qilinadi"', subtext: 'Qo\'rquv orqali boshqarish — manipulyatsiya', highlight: 'red', duration: 3000 },
      { type: 'warning', title: '💸 Pul Talab', content: '"5 000 000 so\'m o\'tkazing, ish yopiladi"', subtext: 'Rasmiy idoralar HECH QACHON bunday qilmaydi', highlight: 'yellow', duration: 2500 },
      { type: 'ai', title: '🤖 CyberSafe AI Aniqladi', content: 'Qo\'rquv asosidagi firibgarlik aniqlandi', subtext: 'Bu raqam 1,200+ shikoyatda qayd etilgan', highlight: 'cyan', duration: 2000 },
      { type: 'safe', title: '✅ Xavfsiz Harakat', content: 'Qo\'ng\'iroqni tugatib, advokatga murojaat qiling', subtext: 'Yoki 102 (politsiya) ga qo\'ng\'iroq qiling', highlight: 'green', duration: 3000 },
    ],
  },
];

const stepColors = {
  red: { bg: 'rgba(255,60,60,0.12)', border: 'rgba(255,60,60,0.4)', text: '#FF3C3C', glow: 'rgba(255,60,60,0.25)' },
  yellow: { bg: 'rgba(255,200,0,0.1)', border: 'rgba(255,200,0,0.4)', text: '#FFC800', glow: 'rgba(255,200,0,0.2)' },
  cyan: { bg: 'rgba(31,214,255,0.1)', border: 'rgba(31,214,255,0.4)', text: '#1FD6FF', glow: 'rgba(31,214,255,0.2)' },
  green: { bg: 'rgba(0,255,157,0.1)', border: 'rgba(0,255,157,0.4)', text: '#00FF9D', glow: 'rgba(0,255,157,0.2)' },
};

function PhoneFrame({ scenario, currentStep, isPlaying }: {
  scenario: ScamScenario;
  currentStep: number;
  isPlaying: boolean;
}) {
  const step = scenario.steps[currentStep];
  if (!step) return null;
  const colors = stepColors[step.highlight || 'cyan'];

  return (
    <div
      className="relative mx-auto"
      style={{
        width: 220,
        background: 'linear-gradient(180deg, #0d1f3c 0%, #060e1c 100%)',
        border: `2px solid ${colors.border}`,
        borderRadius: 32,
        boxShadow: `0 0 40px ${colors.glow}, 0 20px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)`,
        minHeight: 380,
        transition: 'border-color 0.5s ease, box-shadow 0.5s ease',
        overflow: 'hidden',
      }}
    >
      {/* Phone notch */}
      <div className="flex justify-center pt-3 pb-1">
        <div className="w-20 h-5 rounded-full flex items-center justify-center gap-1.5" style={{ background: '#030810' }}>
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#1a2a3a' }} />
          <div className="w-3 h-3 rounded-full" style={{ background: '#0d1a2a' }} />
        </div>
      </div>

      {/* Status bar */}
      <div className="flex items-center justify-between px-4 pb-2">
        <span className="text-xs" style={{ color: '#4a6a8a', fontSize: 10 }}>9:41</span>
        <div className="flex items-center gap-1">
          <div className="flex gap-0.5 items-end">
            {[3, 5, 7, 9].map((h, i) => (
              <div key={i} className="w-0.5 rounded-sm" style={{ height: h, background: i < 3 ? '#1FD6FF' : '#2a3a4a' }} />
            ))}
          </div>
          <svg width="12" height="8" viewBox="0 0 24 12" fill="none">
            <rect x="1" y="1" width="18" height="10" rx="2" stroke="#1FD6FF" strokeWidth="1.5" />
            <rect x="3" y="3" width="12" height="6" rx="1" fill="#1FD6FF" />
            <path d="M21 4v4a2 2 0 0 0 0-4z" fill="#1FD6FF" />
          </svg>
        </div>
      </div>

      {/* Screen content */}
      <div className="px-4 pb-6 flex flex-col items-center gap-3">
        {/* Step type icon area */}
        <div className="relative flex items-center justify-center mt-2" style={{ width: 80, height: 80 }}>
          {/* Pulse rings for danger states */}
          {(step.highlight === 'red' || step.highlight === 'yellow') && isPlaying && (
            <>
              <div
                className="absolute rounded-full"
                style={{
                  width: 80, height: 80,
                  background: `${colors.bg}`,
                  border: `1px solid ${colors.border}`,
                  animation: 'ping 1.2s cubic-bezier(0,0,0.2,1) infinite',
                }}
              />
              <div
                className="absolute rounded-full"
                style={{
                  width: 64, height: 64,
                  background: `${colors.bg}`,
                  border: `1px solid ${colors.border}`,
                  animation: 'ping 1.2s cubic-bezier(0,0,0.2,1) infinite',
                  animationDelay: '0.3s',
                }}
              />
            </>
          )}

          {/* Icon circle */}
          <div
            className="relative z-10 w-14 h-14 rounded-full flex items-center justify-center"
            style={{
              background: colors.bg,
              border: `2px solid ${colors.border}`,
              boxShadow: `0 0 20px ${colors.glow}`,
              transition: 'all 0.5s ease',
            }}
          >
            {step.type === 'call' && (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.text} strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z" />
              </svg>
            )}
            {step.type === 'sms' && (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.text} strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            )}
            {step.type === 'otp' && (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.text} strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            )}
            {step.type === 'warning' && (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.text} strokeWidth="2">
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                <path d="M12 9v4" /><path d="M12 17h.01" />
              </svg>
            )}
            {step.type === 'ai' && (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.text} strokeWidth="2">
                <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2z" />
                <circle cx="7.5" cy="14.5" r="1.5" fill={colors.text} />
                <circle cx="16.5" cy="14.5" r="1.5" fill={colors.text} />
              </svg>
            )}
            {step.type === 'safe' && (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.text} strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            )}
          </div>
        </div>

        {/* Caller info for call steps */}
        {step.type === 'call' && (
          <div className="text-center">
            <p className="text-sm font-bold" style={{ color: '#EAF6FF' }}>{scenario.callerName}</p>
            <p className="text-xs mt-0.5" style={{ color: '#6E8399' }}>{scenario.callerNumber}</p>
            <div
              className="mt-1.5 px-2 py-0.5 rounded-full inline-flex items-center gap-1"
              style={{ background: 'rgba(255,60,60,0.12)', border: '1px solid rgba(255,60,60,0.3)' }}
            >
              <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#FF3C3C' }} />
              <span className="text-xs" style={{ color: '#FF3C3C' }}>Shubhali raqam</span>
            </div>
          </div>
        )}

        {/* Step content card */}
        <div
          className="w-full rounded-2xl px-3 py-3"
          style={{
            background: colors.bg,
            border: `1px solid ${colors.border}`,
            boxShadow: `0 0 16px ${colors.glow}`,
            transition: 'all 0.5s ease',
          }}
        >
          <p className="text-xs font-bold mb-1" style={{ color: colors.text }}>{step.title}</p>
          <p className="text-xs leading-relaxed" style={{ color: '#C8D8E8' }}>{step.content}</p>
          {step.subtext && (
            <p className="text-xs mt-1.5 font-medium" style={{ color: step.highlight === 'green' ? '#80FFD0' : step.highlight === 'cyan' ? '#80E8FF' : '#FFB3B3' }}>
              {step.subtext}
            </p>
          )}
        </div>

        {/* AI badge for ai steps */}
        {step.type === 'ai' && (
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{ background: 'rgba(31,214,255,0.08)', border: '1px solid rgba(31,214,255,0.25)' }}
          >
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#1FD6FF' }} />
            <span className="text-xs font-semibold" style={{ color: '#1FD6FF' }}>AI Threat Detection: Active</span>
          </div>
        )}

        {/* Home indicator */}
        <div className="mt-auto pt-2">
          <div className="w-20 h-1 rounded-full mx-auto" style={{ background: 'rgba(255,255,255,0.15)' }} />
        </div>
      </div>
    </div>
  );
}

export default function ScamScenarioDemo() {
  const [activeScenario, setActiveScenario] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scenario = scenarios[activeScenario];

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startScenario = useCallback(() => {
    clearTimer();
    setCurrentStep(0);
    setIsPlaying(true);
    setIsFinished(false);
  }, [clearTimer]);

  useEffect(() => {
    if (!isPlaying || isFinished) return;
    const step = scenario.steps[currentStep];
    if (!step) return;

    timerRef.current = setTimeout(() => {
      const nextStep = currentStep + 1;
      if (nextStep < scenario.steps.length) {
        setCurrentStep(nextStep);
      } else {
        setIsPlaying(false);
        setIsFinished(true);
      }
    }, step.duration);

    return () => clearTimer();
  }, [isPlaying, currentStep, scenario, isFinished, clearTimer]);

  const handleScenarioChange = (idx: number) => {
    clearTimer();
    setActiveScenario(idx);
    setCurrentStep(0);
    setIsPlaying(false);
    setIsFinished(false);
  };

  const handlePrev = () => {
    const prev = (activeScenario - 1 + scenarios.length) % scenarios.length;
    handleScenarioChange(prev);
  };

  const handleNext = () => {
    const next = (activeScenario + 1) % scenarios.length;
    handleScenarioChange(next);
  };

  const dangerColor = scenario.dangerLevel === 'critical' ? '#FF3C3C' : '#FFC800';
  const dangerBg = scenario.dangerLevel === 'critical' ? 'rgba(255,60,60,0.1)' : 'rgba(255,200,0,0.1)';
  const dangerBorder = scenario.dangerLevel === 'critical' ? 'rgba(255,60,60,0.3)' : 'rgba(255,200,0,0.3)';

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: 'rgba(6, 14, 28, 0.97)',
        border: '1px solid rgba(31, 214, 255, 0.15)',
        boxShadow: '0 0 60px rgba(0,0,0,0.7), 0 0 120px rgba(31,214,255,0.04)',
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-4"
        style={{
          background: 'rgba(10, 22, 40, 0.9)',
          borderBottom: '1px solid rgba(31, 214, 255, 0.1)',
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background: 'rgba(31,214,255,0.1)', border: '1px solid rgba(31,214,255,0.25)' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <div>
            <h2 className="text-sm font-bold" style={{ color: '#EAF6FF' }}>Qanday aldashadi?</h2>
            <p className="text-xs" style={{ color: '#6E8399' }}>Interaktiv firibgarlik stsenariyalari</p>
          </div>
        </div>
        <div
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
          style={{ background: 'rgba(0,255,157,0.08)', border: '1px solid rgba(0,255,157,0.2)' }}
        >
          <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#00FF9D' }} />
          <span className="text-xs font-semibold" style={{ color: '#00FF9D' }}>Ta'lim Rejimi</span>
        </div>
      </div>

      <div className="p-5 space-y-6">
        {/* Scenario selector tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {scenarios.map((s, i) => (
            <button
              key={s.id}
              onClick={() => handleScenarioChange(i)}
              className="flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200"
              style={{
                background: activeScenario === i ? 'rgba(31,214,255,0.15)' : 'rgba(255,255,255,0.04)',
                border: `1px solid ${activeScenario === i ? 'rgba(31,214,255,0.4)' : 'rgba(255,255,255,0.08)'}`,
                color: activeScenario === i ? '#1FD6FF' : '#6E8399',
                boxShadow: activeScenario === i ? '0 0 12px rgba(31,214,255,0.15)' : 'none',
              }}
            >
              {i + 1}. {s.titleUz}
            </button>
          ))}
        </div>

        {/* Main content: phone + info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Left: Phone demo */}
          <div className="flex flex-col items-center gap-4">
            {/* Scenario title */}
            <div className="text-center">
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-2"
                style={{ background: dangerBg, border: `1px solid ${dangerBorder}` }}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={dangerColor} strokeWidth="2.5">
                  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                  <path d="M12 9v4" /><path d="M12 17h.01" />
                </svg>
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: dangerColor }}>
                  {scenario.dangerLevel === 'critical' ? 'Kritik Xavf' : 'Yuqori Xavf'}
                </span>
              </div>
              <h3 className="text-sm font-bold" style={{ color: '#EAF6FF' }}>{scenario.title}</h3>
            </div>

            {/* Phone frame */}
            <PhoneFrame scenario={scenario} currentStep={currentStep} isPlaying={isPlaying} />

            {/* Step progress dots */}
            <div className="flex items-center gap-2">
              {scenario.steps.map((_, i) => (
                <div
                  key={i}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === currentStep ? 20 : 6,
                    height: 6,
                    background: i < currentStep ? '#00FF9D' : i === currentStep ? '#1FD6FF' : 'rgba(255,255,255,0.15)',
                    boxShadow: i === currentStep ? '0 0 8px rgba(31,214,255,0.5)' : 'none',
                  }}
                />
              ))}
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 active:scale-95"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#6E8399',
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              {!isPlaying && !isFinished ? (
                <button
                  onClick={startScenario}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 active:scale-95"
                  style={{
                    background: 'rgba(31,214,255,0.15)',
                    border: '1px solid rgba(31,214,255,0.4)',
                    color: '#1FD6FF',
                    boxShadow: '0 0 20px rgba(31,214,255,0.15)',
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                  Demo ko'rish
                </button>
              ) : isFinished ? (
                <button
                  onClick={startScenario}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 active:scale-95"
                  style={{
                    background: 'rgba(0,255,157,0.12)',
                    border: '1px solid rgba(0,255,157,0.35)',
                    color: '#00FF9D',
                    boxShadow: '0 0 20px rgba(0,255,157,0.12)',
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                    <path d="M3 3v5h5" />
                  </svg>
                  Qayta ko'rish
                </button>
              ) : (
                <div
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold"
                  style={{
                    background: 'rgba(255,200,0,0.08)',
                    border: '1px solid rgba(255,200,0,0.25)',
                    color: '#FFC800',
                  }}
                >
                  <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#FFC800' }} />
                  Ijro etilmoqda...
                </div>
              )}

              <button
                onClick={handleNext}
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 active:scale-95"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#6E8399',
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right: Info panels */}
          <div className="space-y-4">
            {/* Red flags */}
            <div
              className="rounded-xl p-4"
              style={{
                background: 'rgba(255,60,60,0.06)',
                border: '1px solid rgba(255,60,60,0.2)',
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FF3C3C" strokeWidth="2">
                  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                  <path d="M12 9v4" /><path d="M12 17h.01" />
                </svg>
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#FF3C3C' }}>Xavf Belgilari</span>
              </div>
              <ul className="space-y-2">
                {scenario.redFlags.map((flag, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: '#FF3C3C' }} />
                    <span className="text-xs leading-relaxed" style={{ color: '#FFB3B3' }}>{flag}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Never share */}
            <div
              className="rounded-xl p-4"
              style={{
                background: 'rgba(255,200,0,0.06)',
                border: '1px solid rgba(255,200,0,0.2)',
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFC800" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#FFC800' }}>Hech Qachon Bermang</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {scenario.neverShare.map((item, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold"
                    style={{
                      background: 'rgba(255,200,0,0.1)',
                      border: '1px solid rgba(255,200,0,0.25)',
                      color: '#FFC800',
                    }}
                  >
                    🚫 {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Safe action */}
            <div
              className="rounded-xl p-4"
              style={{
                background: 'rgba(0,255,157,0.06)',
                border: '1px solid rgba(0,255,157,0.2)',
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00FF9D" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#00FF9D' }}>Nima Qilish Kerak?</span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: '#80FFD0' }}>{scenario.safeAction}</p>
            </div>

            {/* Scenario counter */}
            <div className="flex items-center justify-between px-1">
              <span className="text-xs" style={{ color: '#4a6a8a' }}>
                Stsenariy {activeScenario + 1} / {scenarios.length}
              </span>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#1FD6FF' }} />
                <span className="text-xs" style={{ color: '#4a6a8a' }}>CyberSafe-UZ Ta'lim Tizimi</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom safety note */}
        <div
          className="rounded-xl px-4 py-3 flex items-start gap-3"
          style={{
            background: 'rgba(31,214,255,0.04)',
            border: '1px solid rgba(31,214,255,0.1)',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1FD6FF" strokeWidth="2" className="flex-shrink-0 mt-0.5">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4" /><path d="M12 8h.01" />
          </svg>
          <p className="text-xs leading-relaxed" style={{ color: '#6E8399' }}>
            Bu simulyatsiyalar faqat ta'lim maqsadida yaratilgan. Haqiqiy firibgarlik urinishlarini aniqlash va ulardan himoyalanish uchun CyberSafe-UZ dan foydalaning.
          </p>
        </div>
      </div>
    </div>
  );
}
