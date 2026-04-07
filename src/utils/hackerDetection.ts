// ============================================================
// CyberSafe-UZ — Hacker & Scam Detection Engine
// Simulates fraud detection using behavioral patterns
// NOTE: In production, this logic runs on the backend threat engine.
// Frontend receives pre-scored results via API/WebSocket.
// ============================================================

import type { ThreatLevel, ScamType, ThreatIndicator } from '@/types';

export interface DetectionResult {
  riskScore: number; // 0–100
  level: ThreatLevel;
  scamType: ScamType;
  indicators: ThreatIndicator[];
  explanation: string;
}

// Known scam patterns (demo data — in production sourced from threat intelligence DB)
const KNOWN_SCAM_PATTERNS = [
  { prefix: '+998 90 123', scamType: 'fake_bank_employee' as ScamType, baseScore: 87 },
  { prefix: '+998 91 234', scamType: 'phishing' as ScamType, baseScore: 72 },
  { prefix: '+998 93 345', scamType: 'gift_fraud' as ScamType, baseScore: 91 },
  { prefix: '+998 94 456', scamType: 'loan_offer' as ScamType, baseScore: 65 },
  { prefix: '+998 95 567', scamType: 'unknown_number' as ScamType, baseScore: 35 },
  { prefix: '+998 97 678', scamType: 'social_engineering' as ScamType, baseScore: 78 },
  { prefix: '+998 98 789', scamType: 'sms_phishing' as ScamType, baseScore: 68 },
  { prefix: '+998 99 890', scamType: 'investment_fraud' as ScamType, baseScore: 82 },
];

// Social engineering keywords that increase risk score
const SOCIAL_ENGINEERING_KEYWORDS = [
  'bank', 'karta', 'pin', 'kod', 'parol', 'hisobingiz', 'bloklangan',
  'sovg\'a', 'yutdingiz', 'kredit', 'qarz', 'zudlik', 'hoziroq',
];

/**
 * Analyzes a phone number and returns a threat detection result.
 * In production: this is a backend API call to the threat scoring engine.
 */
export function analyzePhoneNumber(phoneNumber: string): DetectionResult {
  const cleaned = phoneNumber.replace(/\s/g, '');
  const indicators: ThreatIndicator[] = [];
  let riskScore = 0;
  let scamType: ScamType = 'unknown_number';

  // Check against known scam patterns
  const knownPattern = KNOWN_SCAM_PATTERNS.find(p =>
    cleaned.startsWith(p.prefix.replace(/\s/g, ''))
  );

  if (knownPattern) {
    riskScore = knownPattern.baseScore;
    scamType = knownPattern.scamType;
    indicators.push({
      type: 'known_scam_pattern',
      value: 'Raqam scam bazasida mavjud',
      confidence: 0.92,
    });
  } else {
    // Heuristic scoring for unknown numbers
    riskScore = calculateHeuristicScore(cleaned, indicators);
  }

  // Add time-based indicator (calls at unusual hours increase risk)
  const hour = new Date().getHours();
  if (hour < 8 || hour > 21) {
    riskScore = Math.min(riskScore + 10, 100);
    indicators.push({
      type: 'unusual_time',
      value: `Noodatiy vaqtda qo'ng'iroq (${hour}:00)`,
      confidence: 0.6,
    });
  }

  // Add repeated attempt indicator
  const attemptCount = Math.floor(Math.random() * 50) + 1;
  if (attemptCount > 10) {
    riskScore = Math.min(riskScore + 5, 100);
    indicators.push({
      type: 'repeated_attempts',
      value: `${attemptCount} marta urinish qayd etilgan`,
      confidence: 0.85,
    });
  }

  const level = scoreToLevel(riskScore);
  const explanation = generateExplanation(scamType, riskScore, indicators);

  return { riskScore, level, scamType, indicators, explanation };
}

function calculateHeuristicScore(phone: string, indicators: ThreatIndicator[]): number {
  let score = 20; // base score for unknown numbers

  // Check operator code
  const operatorCode = phone.slice(4, 6);
  const highRiskOperators = ['77', '88'];
  if (highRiskOperators.includes(operatorCode)) {
    score += 15;
    indicators.push({
      type: 'operator_risk',
      value: 'Yuqori xavfli operator kodi',
      confidence: 0.5,
    });
  }

  // Simulate community report check
  const communityReports = Math.floor(Math.random() * 200);
  if (communityReports > 50) {
    score += Math.min(communityReports / 5, 30);
    indicators.push({
      type: 'community_reports',
      value: `${communityReports} foydalanuvchi hisobot qilgan`,
      confidence: 0.78,
    });
  }

  return Math.min(score, 100);
}

function scoreToLevel(score: number): ThreatLevel {
  if (score >= 80) return 'critical';
  if (score >= 60) return 'danger';
  if (score >= 35) return 'suspicious';
  return 'safe';
}

function generateExplanation(scamType: ScamType, score: number, indicators: ThreatIndicator[]): string {
  const scamDescriptions: Record<ScamType, string> = {
    fake_bank_employee: "Bu raqam bank nomidan qo'ng'iroq qiluvchi sifatida qayd etilgan. Karta ma'lumotlari yoki SMS kodlarni so'rashi mumkin.",
    phishing: "Bu raqam phishing urinishlari bilan bog'liq. Shaxsiy ma'lumotlaringizni bermang.",
    gift_fraud: "Bu raqam soxta sovg'a va yutqaziq firibgarligi bilan bog'liq.",
    loan_offer: "Bu raqam soxta kredit takliflari bilan bog'liq. Hech qanday to'lov qilmang.",
    unknown_number: "Bu raqam haqida ma'lumot yo'q. Ehtiyot bo'ling.",
    social_engineering: "Bu raqam ijtimoiy muhandislik usullari bilan aldash uchun ishlatilgan.",
    sms_phishing: "Bu raqam SMS phishing kampaniyalari bilan bog'liq.",
    investment_fraud: "Bu raqam soxta investitsiya takliflari bilan bog'liq.",
    tech_support_scam: "Bu raqam soxta texnik yordam firibgarligi bilan bog'liq.",
    safe: "Bu raqam xavfsiz ko'rinadi. Hech qanday shubhali faoliyat aniqlanmadi.",
  };

  return scamDescriptions[scamType] || "Bu raqam haqida ma'lumot yo'q.";
}

/**
 * Detects social engineering keywords in a message
 */
export function detectSocialEngineering(message: string): { detected: boolean; keywords: string[] } {
  const lower = message.toLowerCase();
  const found = SOCIAL_ENGINEERING_KEYWORDS.filter(kw => lower.includes(kw));
  return { detected: found.length > 0, keywords: found };
}
