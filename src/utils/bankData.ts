// ============================================================
// CyberSafe-UZ — Bank Connector Data
// DEMO RECORDS — Not live integrations
// Real bank integrations require formal agreements with each bank.
// This data represents the architecture-ready connector interface.
// ============================================================

import type { BankConnector } from '@/types';

/**
 * Uzbekistan Bank Connectors
 * Status: DEMO ONLY — Architecture-ready interfaces
 * Live integration requires: formal API agreement, security audit, regulatory approval
 */
export const UZBEKISTAN_BANK_CONNECTORS: BankConnector[] = [
  {
    id: 'kapitalbank',
    bankName: 'Kapitalbank',
    bankCode: 'KPBK',
    supportedEvents: ['suspicious_transaction', 'fraud_alert', 'otp_request'],
    webhookSupport: true,
    verificationFeatures: ['phone_verification', 'otp_validation', 'transaction_alert'],
    status: 'demo_only',
    environment: 'demo',
    notes: 'Demo rejimi. Haqiqiy integratsiya uchun Kapitalbank bilan rasmiy shartnoma talab etiladi.',
    contactEmail: 'api@kapitalbank.uz',
    apiVersion: 'v2.0',
  },
  {
    id: 'ipotekabank',
    bankName: 'Ipoteka-bank',
    bankCode: 'IPBK',
    supportedEvents: ['account_access', 'login_attempt', 'fraud_alert'],
    webhookSupport: true,
    verificationFeatures: ['phone_verification', 'fraud_reporting'],
    status: 'planned',
    environment: 'demo',
    notes: 'Rejalashtirilgan integratsiya. API hujjatlari tayyorlanmoqda.',
    apiVersion: 'v1.5',
  },
  {
    id: 'hamkorbank',
    bankName: 'Hamkorbank',
    bankCode: 'HMBK',
    supportedEvents: ['suspicious_transaction', 'card_blocked', 'otp_request'],
    webhookSupport: false,
    verificationFeatures: ['phone_verification', 'otp_validation', 'account_freeze'],
    status: 'pending_integration',
    environment: 'staging',
    notes: 'Integratsiya jarayonida. Webhook qo\'llab-quvvatlash keyingi versiyada.',
    contactEmail: 'tech@hamkorbank.uz',
    apiVersion: 'v1.0',
  },
  {
    id: 'uzpromstroybank',
    bankName: 'Uzpromstroybank',
    bankCode: 'UPSB',
    supportedEvents: ['fraud_alert', 'account_access'],
    webhookSupport: true,
    verificationFeatures: ['phone_verification', 'transaction_alert', 'fraud_reporting'],
    status: 'demo_only',
    environment: 'demo',
    notes: 'Demo rejimi. Haqiqiy integratsiya uchun rasmiy murojaat talab etiladi.',
    apiVersion: 'v2.1',
  },
  {
    id: 'agrobank',
    bankName: 'Agrobank',
    bankCode: 'AGBK',
    supportedEvents: ['suspicious_transaction', 'otp_request'],
    webhookSupport: false,
    verificationFeatures: ['phone_verification', 'otp_validation'],
    status: 'planned',
    environment: 'demo',
    notes: 'Rejalashtirilgan. Qishloq xo\'jaligi sektori uchun maxsus integratsiya.',
    apiVersion: 'v1.0',
  },
  {
    id: 'asaka',
    bankName: 'Asaka Bank',
    bankCode: 'ASKB',
    supportedEvents: ['fraud_alert', 'card_blocked', 'login_attempt'],
    webhookSupport: true,
    verificationFeatures: ['phone_verification', 'otp_validation', 'account_freeze', 'fraud_reporting'],
    status: 'demo_only',
    environment: 'demo',
    notes: 'Demo rejimi. Korporativ mijozlar uchun kengaytirilgan integratsiya rejalashtirilgan.',
    contactEmail: 'digital@asakabank.uz',
    apiVersion: 'v3.0',
  },
];

/**
 * Returns connector status label in Uzbek
 */
export function getConnectorStatusLabel(status: BankConnector['status']): { label: string; color: string } {
  const labels: Record<BankConnector['status'], { label: string; color: string }> = {
    active: { label: 'Faol', color: 'success' },
    pending_integration: { label: 'Integratsiyada', color: 'warning' },
    demo_only: { label: 'Demo', color: 'primary' },
    planned: { label: 'Rejalashtirilgan', color: 'muted' },
    inactive: { label: 'Faol emas', color: 'danger' },
  };
  return labels[status];
}

/**
 * Backend Architecture Plan for Bank Connector Service
 *
 * Production bank connector service would include:
 * 1. Auth Service: JWT + OTP via Eskiz.uz / Playmobile
 * 2. Bank Connector Service: Adapter pattern per bank API
 * 3. Webhook Ingestion: Signature validation (HMAC-SHA256)
 * 4. Threat Scoring Engine: ML model + rule-based scoring
 * 5. Notification Service: Push + SMS + in-app alerts
 * 6. Audit Logging: Immutable event log (append-only)
 * 7. Admin Monitoring: Real-time dashboard + alerting
 *
 * Observability Stack:
 * - Structured logs: JSON → Loki / CloudWatch
 * - Metrics: Prometheus + Grafana
 * - Tracing: OpenTelemetry
 * - Uptime: Checkly / UptimeRobot
 * - Error tracking: Sentry
 *
 * Database Strategy:
 * - Primary: PostgreSQL (Supabase) — user data, threats, audit logs
 * - Cache: Redis — session tokens, rate limiting, real-time state
 * - Search: Elasticsearch — phone number reputation lookup
 * - Queue: BullMQ — async threat processing, notifications
 */
