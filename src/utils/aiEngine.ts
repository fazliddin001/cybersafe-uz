// ============================================================
// CyberSafe-UZ — AI Recommendation Engine
// Generates Uzbek-language security recommendations
// NOTE: In production, this connects to a real AI backend (GPT-4 / Gemini / local LLM).
// The frontend sends context; the backend returns structured recommendations.
// ============================================================

import type { AIMessage, ThreatLevel } from '@/types';
import { analyzePhoneNumber } from './hackerDetection';

/**
 * Generates an AI response for a user message.
 * Simulates backend AI processing with realistic Uzbek responses.
 */
export function generateAIResponse(userMessage: string): AIMessage {
  const lower = userMessage.toLowerCase();
  const phoneMatch = userMessage.match(/\+998[\s\d]{9,}/);

  // Phone number analysis
  if (phoneMatch) {
    const phone = phoneMatch[0].trim();
    const analysis = analyzePhoneNumber(phone);
    return buildPhoneAnalysisResponse(phone, analysis);
  }

  // Bank-related questions
  if (lower.includes('bank') || lower.includes('karta') || lower.includes('pin')) {
    return buildBankSafetyResponse();
  }

  // Scam type questions
  if (lower.includes('scam') || lower.includes('firibgar') || lower.includes('tur')) {
    return buildScamTypesResponse();
  }

  // Protection advice
  if (lower.includes('himoya') || lower.includes('qanday') || lower.includes('maslahat')) {
    return buildProtectionAdviceResponse();
  }

  // OTP / SMS code questions
  if (lower.includes('sms') || lower.includes('kod') || lower.includes('otp')) {
    return buildOTPSafetyResponse();
  }

  // Phishing questions
  if (lower.includes('phishing') || lower.includes('havola') || lower.includes('link')) {
    return buildPhishingResponse();
  }

  // Default helpful response
  return buildDefaultResponse();
}

function buildPhoneAnalysisResponse(phone: string, analysis: ReturnType<typeof analyzePhoneNumber>): AIMessage {
  const riskEmoji = analysis.level === 'safe' ? '✅' : analysis.level === 'suspicious' ? '⚠️' : '🚨';
  const maskedPhone = phone.slice(0, 7) + '***' + phone.slice(-2);

  let content = `${riskEmoji} **${maskedPhone}** raqami tahlil qilindi.\n\n`;
  content += `**Xavf darajasi:** ${getRiskLabelUz(analysis.level)} (${analysis.riskScore}/100)\n\n`;
  content += `${analysis.explanation}\n\n`;

  if (analysis.indicators.length > 0) {
    content += `**Aniqlangan belgilar:**\n`;
    analysis.indicators.forEach(ind => {
      content += `• ${ind.value}\n`;
    });
    content += '\n';
  }

  if (analysis.level !== 'safe') {
    content += `**Tavsiya:** Bu raqamga javob bermang. Agar bank nomidan qo'ng'iroq bo'lsa, qo'ng'iroqni yakunlang va bankingizning rasmiy raqamiga o'zingiz qo'ng'iroq qiling.`;
  } else {
    content += `**Tavsiya:** Bu raqam xavfsiz ko'rinadi, lekin hech qachon shaxsiy ma'lumotlaringizni telefon orqali bermang.`;
  }

  return {
    id: `ai-${Date.now()}`,
    role: 'assistant',
    content,
    timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
    riskBadge: {
      label: getRiskLabelUz(analysis.level),
      level: analysis.level,
    },
    metadata: {
      phoneNumber: phone,
      riskScore: analysis.riskScore,
      scamType: analysis.scamType,
    },
  };
}

function buildBankSafetyResponse(): AIMessage {
  return {
    id: `ai-${Date.now()}`,
    role: 'assistant',
    content: `🏦 **Bank xavfsizligi bo'yicha muhim qoidalar:**\n\n• **Hech qachon** telefon orqali karta raqami, CVV, PIN kod yoki SMS kodni bermang\n• Bank xodimlari hech qachon sizdan bu ma'lumotlarni so'ramaydi\n• Agar kimdir bank nomidan qo'ng'iroq qilib, ma'lumot so'rasa — bu 100% firibgarlik\n• Qo'ng'iroqni darhol yakunlang va bankingizning rasmiy raqamiga qo'ng'iroq qiling\n• Rasmiy bank raqamlari: Kapitalbank 1500, Ipoteka bank 1007, Hamkorbank 1217\n\n⚠️ **Eslatma:** Bu platforma demo rejimida ishlaydi. Haqiqiy bank integratsiyasi uchun rasmiy shartnoma talab etiladi.`,
    timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
    riskBadge: { label: 'Muhim', level: 'suspicious' },
  };
}

function buildScamTypesResponse(): AIMessage {
  return {
    id: `ai-${Date.now()}`,
    role: 'assistant',
    content: `📋 **O'zbekistonda eng ko'p uchraydigan scam turlari:**\n\n1. **Soxta bank xodimi** — Bankdan qo'ng'iroq qilib, karta ma'lumotlarini so'rashadi\n2. **Phishing SMS** — Soxta havolalar orqali ma'lumot o'g'irlash\n3. **Sovg'a firibgarligi** — "Yutib oldingiz!" deb aldashadi\n4. **Kredit taklifi** — Soxta kredit va qarz takliflari\n5. **Investitsiya firibgarligi** — Tez boyish va'dalari\n6. **Texnik yordam** — Kompyuteringizda virus bor deb qo'rqitishadi\n\nBarcha bu turlardan CyberSafe-UZ sizni himoya qiladi. Shubhali raqamni tekshirish uchun menga yuboring.`,
    timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
    riskBadge: { label: "Ma'lumot", level: 'suspicious' },
  };
}

function buildProtectionAdviceResponse(): AIMessage {
  return {
    id: `ai-${Date.now()}`,
    role: 'assistant',
    content: `🛡️ **Raqamli xavfsizlik bo'yicha asosiy maslahatlar:**\n\n• Noma'lum raqamlardan kelgan qo'ng'iroqlarga javob bermang\n• Hech qachon SMS orqali kelgan havolalarga kirmang\n• Ijtimoiy tarmoqlarda shaxsiy ma'lumotlaringizni cheklab qo'ying\n• Har bir hisob uchun alohida kuchli parol ishlating\n• Ikki bosqichli tasdiqlashni yoqing\n• Shubhali raqamlarni darhol bloklang va hisobot qiling\n• CyberSafe-UZ AI yordamchisidan har doim maslahat oling\n\n💡 Qo'shimcha savol bo'lsa, menga yozing!`,
    timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
  };
}

function buildOTPSafetyResponse(): AIMessage {
  return {
    id: `ai-${Date.now()}`,
    role: 'assistant',
    content: `🔐 **SMS kod va OTP xavfsizligi:**\n\n⛔ **Hech qachon SMS kodingizni hech kimga bermang:**\n• Bank xodimiga ham\n• Do'stingizga ham\n• Texnik yordamchiga ham\n\n✅ **SMS kod faqat:**\n• Siz o'zingiz boshlagan operatsiya uchun\n• Rasmiy bank/xizmat saytida kiritish uchun\n\n🚨 **Agar kimdir SMS kodingizni so'rasa** — bu 100% firibgarlik. Qo'ng'iroqni yakunlang va bankingizga xabar bering.`,
    timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
    riskBadge: { label: 'Kritik', level: 'critical' },
  };
}

function buildPhishingResponse(): AIMessage {
  return {
    id: `ai-${Date.now()}`,
    role: 'assistant',
    content: `🎣 **Phishing hujumlaridan himoyalanish:**\n\n• SMS yoki email orqali kelgan havolalarga kirmang\n• Havola manzilini diqqat bilan tekshiring (bank.uz vs bank-uz.com)\n• Rasmiy saytlar HTTPS bilan boshlanadi\n• Shoshilinch xabarlar ("Hisobingiz bloklanadi!") — bu firibgarlik belgisi\n• Shubhali havolani CyberSafe-UZ orqali tekshiring\n\n💡 Shubhali havolani menga yuboring, tekshirib beraman!`,
    timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
    riskBadge: { label: 'Phishing', level: 'danger' },
  };
}

function buildDefaultResponse(): AIMessage {
  return {
    id: `ai-${Date.now()}`,
    role: 'assistant',
    content: `Salom! Men CyberSafe-UZ AI yordamchisi. Sizga quyidagilarda yordam bera olaman:\n\n• 📞 **Raqam tekshirish** — Har qanday +998 raqamini yuboring\n• 🏦 **Bank xavfsizligi** — "bank xavfsizligi" deb yozing\n• 🎭 **Scam turlari** — "scam turlari" deb yozing\n• 🛡️ **Himoya maslahati** — "himoya maslahati" deb yozing\n• 🔐 **SMS kod xavfsizligi** — "SMS kod" deb yozing\n\nQanday yordam kerak?`,
    timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
  };
}

function getRiskLabelUz(level: ThreatLevel): string {
  const labels: Record<ThreatLevel, string> = {
    safe: 'Xavfsiz',
    suspicious: 'Shubhali',
    danger: 'Xavfli',
    critical: 'Kritik',
  };
  return labels[level];
}
