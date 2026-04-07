/**
 * CyberSafe-UZ — AuthManager
 * LOCAL-ONLY authentication using simulated JWT tokens.
 * Tokens are stored in sessionStorage (cleared on tab close).
 * Backend-ready: Replace token generation with real API calls.
 *
 * SECURITY NOTE: This is a demo-mode auth layer.
 * Production must use server-signed JWTs over HTTPS.
 */

import { getUser, setUser, createSession, closeSession, addAuditEntry } from './IndexedDB';
import type { User, Session } from './IndexedDB';

const TOKEN_KEY = 'cybersafe_token';
const SESSION_KEY = 'cybersafe_session_id';
const TOKEN_EXPIRY_HOURS = 24;

// ─── JWT-like Token (Base64 encoded, not cryptographically signed in demo) ───

interface TokenPayload {
  sub: string; // phone number
  iat: number; // issued at
  exp: number; // expiry
  sessionId: string;
}

function encodeToken(payload: TokenPayload): string {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const body = btoa(JSON.stringify(payload));
  // Demo signature — in production, use HMAC-SHA256 on server
  const sig = btoa(`demo-sig-${payload.sub}-${payload.iat}`);
  return `${header}.${body}.${sig}`;
}

function decodeToken(token: string): TokenPayload | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    return JSON.parse(atob(parts[1])) as TokenPayload;
  } catch {
    return null;
  }
}

// ─── OTP Validation (Demo: any 6-digit code works) ───────────────────────────

function validateOTP(otp: string): boolean {
  // Demo mode: accept any 6-digit OTP
  // Production: validate against server-generated OTP
  return /^\d{6}$/.test(otp);
}

// ─── Session ID ───────────────────────────────────────────────────────────────

function generateSessionId(): string {
  return `sess-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

// ─── Public API ───────────────────────────────────────────────────────────────

export interface AuthResult {
  success: boolean;
  token?: string;
  user?: User;
  error?: string;
}

export async function login(phoneNumber: string, otp: string): Promise<AuthResult> {
  if (!validateOTP(otp)) {
    return { success: false, error: 'Noto\'g\'ri OTP kodi. 6 raqamli kod kiriting.' };
  }

  // Get or create user
  let user = await getUser(phoneNumber);
  if (!user) {
    user = { phone: phoneNumber, createdAt: Date.now() };
  }
  user.lastLogin = Date.now();
  await setUser(user);

  const sessionId = generateSessionId();
  const now = Date.now();
  const exp = now + TOKEN_EXPIRY_HOURS * 3_600_000;

  const payload: TokenPayload = {
    sub: phoneNumber,
    iat: now,
    exp,
    sessionId,
  };

  const token = encodeToken(payload);

  // Persist session
  const session: Session = {
    id: sessionId,
    userId: phoneNumber,
    device: typeof navigator !== 'undefined' ? navigator.userAgent.slice(0, 80) : 'Unknown',
    createdAt: now,
    lastActive: now,
    active: true,
  };
  await createSession(session);

  // Store token
  if (typeof sessionStorage !== 'undefined') {
    sessionStorage.setItem(TOKEN_KEY, token);
    sessionStorage.setItem(SESSION_KEY, sessionId);
  }

  await addAuditEntry({ action: 'LOGIN', userId: phoneNumber, timestamp: now });

  return { success: true, token, user };
}

export async function logout(): Promise<void> {
  const sessionId = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem(SESSION_KEY) : null;

  if (sessionId) {
    await closeSession(sessionId);
  }

  if (typeof sessionStorage !== 'undefined') {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  }

  let user = await getCurrentUser();
  await addAuditEntry({ action: 'LOGOUT', userId: user?.phone, timestamp: Date.now() });
}

export function getToken(): string | null {
  if (typeof sessionStorage === 'undefined') return null;
  return sessionStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  if (typeof sessionStorage !== 'undefined') {
    sessionStorage.setItem(TOKEN_KEY, token);
  }
}

export function isTokenExpired(token: string): boolean {
  const payload = decodeToken(token);
  if (!payload) return true;
  return Date.now() > payload.exp;
}

export async function getCurrentUser(): Promise<User | undefined> {
  const token = getToken();
  if (!token) return undefined;
  if (isTokenExpired(token)) {
    await logout();
    return undefined;
  }
  const payload = decodeToken(token);
  if (!payload) return undefined;
  return getUser(payload.sub);
}

export function isAuthenticated(): boolean {
  const token = getToken();
  if (!token) return false;
  return !isTokenExpired(token);
}
