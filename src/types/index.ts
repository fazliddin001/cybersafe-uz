// ============================================================
// CyberSafe-UZ — Core Type Definitions
// Production-grade TypeScript interfaces for all platform entities
// ============================================================

// ─── Auth & User ────────────────────────────────────────────

export interface User {
  id: string;
  phone: string;
  email?: string;
  fullName?: string;
  avatarUrl?: string;
  role: UserRole;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export type UserRole = 'admin' | 'user' | 'analyst';

export interface UserProfile extends User {
  securityScore: number;
  totalBlockedNumbers: number;
  totalThreatsDetected: number;
  lastActiveAt: string;
  notificationsEnabled: boolean;
  language: 'uz' | 'ru' | 'en';
}

// ─── Threat & Risk ──────────────────────────────────────────

export type ThreatLevel = 'safe' | 'suspicious' | 'danger' | 'critical';
export type ThreatStatus = 'active' | 'resolved' | 'investigating' | 'false_positive';

export interface Threat {
  id: string;
  phoneNumber: string;
  level: ThreatLevel;
  status: ThreatStatus;
  scamType: ScamType;
  riskScore: number; // 0–100
  reportCount: number;
  attemptCount: number;
  firstSeen: string;
  lastSeen: string;
  origin?: string;
  description: string;
  indicators: ThreatIndicator[];
  aiAnalysis?: AIAnalysis;
}

export type ScamType =
  | 'fake_bank_employee' |'phishing' |'gift_fraud' |'loan_offer' |'unknown_number' |'social_engineering' |'sms_phishing' |'investment_fraud' |'tech_support_scam' |'safe';

export interface ThreatIndicator {
  type: string;
  value: string;
  confidence: number; // 0–1
}

export interface AIAnalysis {
  summary: string;
  recommendation: string;
  confidence: number;
  patterns: string[];
  generatedAt: string;
}

// ─── Call Records ───────────────────────────────────────────

export interface CallRecord {
  id: string;
  phoneNumber: string;
  callerName?: string;
  timestamp: string;
  duration?: number; // seconds
  riskLevel: ThreatLevel;
  scamType: ScamType;
  status: CallStatus;
  isBlocked: boolean;
  threatId?: string;
  userAction?: UserCallAction;
}

export type CallStatus = 'blocked' | 'allowed' | 'pending' | 'missed';
export type UserCallAction = 'blocked' | 'allowed' | 'reported' | 'ignored';

// ─── Blocked Numbers ────────────────────────────────────────

export interface BlockedNumber {
  id: string;
  phoneNumber: string;
  riskLevel: ThreatLevel;
  scamType: ScamType;
  blockedAt: string;
  blockedBy: 'user' | 'system' | 'community';
  attemptCount: number;
  reportCount: number;
  notes?: string;
  isActive: boolean;
}

// ─── Security Score ─────────────────────────────────────────

export interface SecurityScore {
  total: number; // 0–100
  breakdown: SecurityScoreBreakdown;
  trend: 'up' | 'down' | 'stable';
  trendValue: number;
  lastCalculated: string;
  recommendations: string[];
}

export interface SecurityScoreBreakdown {
  phoneVerified: number;
  activeProtection: number;
  blockedThreats: number;
  communityContribution: number;
  recentActivity: number;
}

// ─── Security Tips / Education ──────────────────────────────

export interface SecurityTip {
  id: string;
  title: string;
  description: string;
  category: TipCategory;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  readTime: number; // minutes
  icon: string;
  tags: string[];
  isBookmarked?: boolean;
}

export type TipCategory =
  | 'phone_safety' |'bank_security' |'phishing_awareness' |'password_security' |'social_engineering' |'digital_hygiene';

// ─── Bank Connectors ────────────────────────────────────────

export interface BankConnector {
  id: string;
  bankName: string;
  bankCode: string;
  logoUrl?: string;
  supportedEvents: BankEvent[];
  webhookSupport: boolean;
  verificationFeatures: VerificationFeature[];
  status: ConnectorStatus;
  environment: 'production' | 'staging' | 'demo';
  notes: string;
  contactEmail?: string;
  apiVersion?: string;
}

export type BankEvent =
  | 'suspicious_transaction' |'account_access' |'card_blocked' |'otp_request' |'login_attempt' |'fraud_alert';

export type VerificationFeature =
  | 'phone_verification'
  | 'otp_validation' |'transaction_alert' |'account_freeze' |'fraud_reporting';

export type ConnectorStatus =
  | 'active' |'pending_integration' |'demo_only' |'planned' |'inactive';

// ─── AI Assistant ───────────────────────────────────────────

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  riskBadge?: RiskBadge;
  isLoading?: boolean;
  metadata?: AIMessageMetadata;
}

export interface RiskBadge {
  label: string;
  level: ThreatLevel;
}

export interface AIMessageMetadata {
  phoneNumber?: string;
  riskScore?: number;
  scamType?: ScamType;
  analysisId?: string;
}

// ─── Real-time Events ───────────────────────────────────────

export type AlertPriority = 'safe' | 'suspicious' | 'danger' | 'critical';

export interface RealtimeEvent {
  id: string;
  type: RealtimeEventType;
  priority: AlertPriority;
  title: string;
  message: string;
  phoneNumber?: string;
  timestamp: string;
  isRead: boolean;
  data?: Record<string, unknown>;
}

export type RealtimeEventType =
  | 'incoming_call' |'threat_detected' |'number_blocked' |'system_alert' |'score_updated' |'community_report';

export type ConnectionState = 'connecting' | 'connected' | 'disconnected' | 'error';

// ─── Alert Modal ────────────────────────────────────────────

export interface AlertState {
  isOpen: boolean;
  type: 'info' | 'warning' | 'danger' | 'success' | 'critical';
  title: string;
  message: string;
  phoneNumber?: string;
  riskScore?: number;
  onConfirm?: () => void;
  onDismiss?: () => void;
  confirmLabel?: string;
  dismissLabel?: string;
}

// ─── Store State ────────────────────────────────────────────

export interface AppState {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  authLoading: boolean;

  // Security
  securityScore: SecurityScore | null;
  activeThreats: Threat[];
  recentCalls: CallRecord[];
  blockedNumbers: BlockedNumber[];

  // AI
  aiMessages: AIMessage[];
  aiLoading: boolean;

  // Realtime
  connectionState: ConnectionState;
  realtimeEvents: RealtimeEvent[];
  unreadEventCount: number;

  // UI
  alertModal: AlertState;
  sidebarCollapsed: boolean;
}
