// ============================================================
// CyberSafe-UZ — Security Score Logic
// Calculates user security score based on multiple factors
// ============================================================

import type { SecurityScore, SecurityScoreBreakdown, Threat, BlockedNumber, CallRecord } from '@/types';

interface SecurityScoreInput {
  isPhoneVerified: boolean;
  activeThreats: Threat[];
  blockedNumbers: BlockedNumber[];
  recentCalls: CallRecord[];
  hasActiveProtection: boolean;
  communityReports: number;
}

/**
 * Calculates a security score (0–100) based on user's security posture.
 *
 * Scoring breakdown:
 * - Phone verified: 25 points
 * - Active protection enabled: 20 points
 * - Blocked threats (capped at 25): up to 25 points
 * - Community contribution: up to 15 points
 * - Recent activity (no recent threats): up to 15 points
 */
export function calculateSecurityScore(input: SecurityScoreInput): SecurityScore {
  const breakdown: SecurityScoreBreakdown = {
    phoneVerified: input.isPhoneVerified ? 25 : 0,
    activeProtection: input.hasActiveProtection ? 20 : 0,
    blockedThreats: Math.min(input.blockedNumbers.length * 2, 25),
    communityContribution: Math.min(input.communityReports * 3, 15),
    recentActivity: calculateRecentActivityScore(input.recentCalls, input.activeThreats),
  };

  const total = Math.min(
    breakdown.phoneVerified +
    breakdown.activeProtection +
    breakdown.blockedThreats +
    breakdown.communityContribution +
    breakdown.recentActivity,
    100
  );

  const recommendations = generateRecommendations(input, breakdown);

  return {
    total,
    breakdown,
    trend: 'up',
    trendValue: 5,
    lastCalculated: new Date().toISOString(),
    recommendations,
  };
}

function calculateRecentActivityScore(calls: CallRecord[], threats: Threat[]): number {
  const activeThreatsCount = threats.filter(t => t.status === 'active').length;
  const recentDangerCalls = calls.filter(
    c => c.riskLevel === 'danger' || c.riskLevel === 'critical'
  ).length;

  let score = 15;
  score -= activeThreatsCount * 3;
  score -= recentDangerCalls * 2;
  return Math.max(score, 0);
}

function generateRecommendations(
  input: SecurityScoreInput,
  breakdown: SecurityScoreBreakdown
): string[] {
  const recs: string[] = [];

  if (!input.isPhoneVerified) {
    recs.push("Telefon raqamingizni tasdiqlang — bu eng muhim himoya chorasi");
  }
  if (!input.hasActiveProtection) {
    recs.push("Real vaqtli himoyani yoqing — kiruvchi qo'ng'iroqlarni avtomatik tekshirish uchun");
  }
  if (input.blockedNumbers.length < 3) {
    recs.push("Shubhali raqamlarni bloklang — tarmoq himoyasini kuchaytiradi");
  }
  if (input.communityReports < 2) {
    recs.push("Scam raqamlarni hisobot qiling — boshqa foydalanuvchilarga yordam bering");
  }
  if (input.activeThreats.length > 0) {
    recs.push(`${input.activeThreats.length} ta faol tahdidni ko'rib chiqing va hal qiling`);
  }

  return recs;
}

/**
 * Returns a human-readable label for a security score
 */
export function getScoreLabel(score: number): { label: string; color: string } {
  if (score >= 80) return { label: 'Yuqori xavfsizlik', color: 'success' };
  if (score >= 50) return { label: "O'rtacha xavfsizlik", color: 'warning' };
  return { label: 'Past xavfsizlik', color: 'danger' };
}
