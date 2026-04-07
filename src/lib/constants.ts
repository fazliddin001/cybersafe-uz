// ============================================================
// CyberSafe-UZ — Platform Constants
// ============================================================

export const APP_NAME = 'CyberSafe-UZ';
export const APP_VERSION = '1.0.0';
export const APP_DESCRIPTION = "O'zbekiston foydalanuvchilarini scam va phishing'dan himoya qiluvchi AI platforma";

// ─── Security Score Thresholds ──────────────────────────────
export const SCORE_THRESHOLDS = {
  HIGH: 80,
  MEDIUM: 50,
  LOW: 0,
} as const;

// ─── Risk Level Colors ──────────────────────────────────────
export const RISK_COLORS = {
  safe: 'success',
  suspicious: 'warning',
  danger: 'danger',
  critical: 'danger',
} as const;

export const RISK_LABELS_UZ = {
  safe: 'Xavfsiz',
  suspicious: "Shubhali",
  danger: 'Xavfli',
  critical: 'Kritik',
} as const;

// ─── Scam Type Labels (Uzbek) ───────────────────────────────
export const SCAM_TYPE_LABELS_UZ: Record<string, string> = {
  fake_bank_employee: 'Soxta bank xodimi',
  phishing: 'Phishing urinishi',
  gift_fraud: "Sovg\'a firibgarligi",
  loan_offer: 'Kredit taklifi',
  unknown_number: "Noma\'lum raqam",
  social_engineering: 'Ijtimoiy muhandislik',
  sms_phishing: 'SMS phishing',
  investment_fraud: 'Investitsiya firibgarligi',
  tech_support_scam: 'Texnik yordam firibgarligi',
  safe: 'Xavfsiz',
};

// ─── Phone Validation ───────────────────────────────────────
export const UZ_PHONE_PREFIX = '+998';
export const UZ_PHONE_LENGTH = 13; // +998 + 9 digits
export const UZ_PHONE_OPERATORS = ['90', '91', '93', '94', '95', '97', '98', '99', '33', '88', '77'];

// ─── Realtime Config ────────────────────────────────────────
export const REALTIME_CONFIG = {
  RECONNECT_INTERVAL_MS: 3000,
  MAX_RECONNECT_ATTEMPTS: 5,
  MOCK_EVENT_INTERVAL_MS: 8000,
  EVENT_HISTORY_LIMIT: 50,
} as const;

// ─── Demo Credentials ───────────────────────────────────────
export const DEMO_CREDENTIALS = {
  PHONE: '+998 90 000 00 00',
  OTP: '123456',
} as const;

// ─── Security Architecture Notes ────────────────────────────
/**
 * SECURITY ARCHITECTURE (Production-Ready Design):
 *
 * Transport Security:
 * - TLS 1.3 enforced on all API endpoints
 * - HSTS headers with 1-year max-age
 * - Certificate pinning for mobile clients
 *
 * Data Security:
 * - AES-256-GCM encryption at rest (Supabase managed)
 * - Field-level encryption for PII (phone numbers)
 * - Secure key management via Vault
 *
 * Authentication:
 * - JWT with 15-minute access token expiry
 * - Refresh token rotation (7-day sliding window)
 * - OTP via SMS (Eskiz.uz / Playmobile integration)
 * - MFA support architecture-ready
 *
 * Authorization:
 * - RBAC: admin | analyst | user roles
 * - Row-Level Security (RLS) on all Supabase tables
 * - API rate limiting: 100 req/min per user
 *
 * Audit:
 * - Immutable audit log for all security events
 * - Structured JSON logs (Supabase Logs + external SIEM)
 * - GDPR-compliant data retention policies
 *
 * OWASP Top 10 Mitigations:
 * - A01 Broken Access Control: RLS + RBAC
 * - A02 Cryptographic Failures: AES-256 + TLS 1.3
 * - A03 Injection: Parameterized queries (Supabase SDK)
 * - A07 Auth Failures: JWT rotation + OTP + rate limiting
 * - A09 Logging Failures: Structured audit trail
 *
 * Compliance Alignment:
 * - ISO 27001-aligned operational controls
 * - PCI DSS-oriented for future payment expansion
 * - NIST CSF domains: Identify, Protect, Detect, Respond, Recover
 *
 * NOTE: This is a demo/architecture-ready platform.
 * Live bank integrations require formal agreements with each bank.
 * Certifications (ISO 27001, PCI DSS, SOC 2) require formal audit processes.
 */
