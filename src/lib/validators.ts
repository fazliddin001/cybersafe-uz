// ============================================================
// CyberSafe-UZ — Input Validators
// ============================================================

import { UZ_PHONE_PREFIX, UZ_PHONE_LENGTH, UZ_PHONE_OPERATORS } from './constants';

/**
 * Validates an Uzbekistan phone number
 * Format: +998 XX XXX XX XX
 */
export function validateUzPhone(phone: string): { valid: boolean; error?: string } {
  const cleaned = phone.replace(/\s/g, '');

  if (!cleaned.startsWith(UZ_PHONE_PREFIX)) {
    return { valid: false, error: `Raqam ${UZ_PHONE_PREFIX} bilan boshlanishi kerak` };
  }

  if (cleaned.length !== UZ_PHONE_LENGTH) {
    return { valid: false, error: `To'liq raqamni kiriting (${UZ_PHONE_PREFIX} XX XXX XX XX)` };
  }

  const operatorCode = cleaned.slice(4, 6);
  if (!UZ_PHONE_OPERATORS.includes(operatorCode)) {
    return { valid: false, error: "Noto'g'ri operator kodi" };
  }

  return { valid: true };
}

/**
 * Validates a 6-digit OTP code
 */
export function validateOTP(otp: string): { valid: boolean; error?: string } {
  if (!/^\d{6}$/.test(otp)) {
    return { valid: false, error: '6 raqamli kodni kiriting' };
  }
  return { valid: true };
}

/**
 * Formats a phone number for display
 * +998901234567 → +998 90 123 45 67
 */
export function formatPhoneDisplay(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 12) {
    return `+${cleaned.slice(0, 3)} ${cleaned.slice(3, 5)} ${cleaned.slice(5, 8)} ${cleaned.slice(8, 10)} ${cleaned.slice(10, 12)}`;
  }
  return phone;
}

/**
 * Masks a phone number for privacy display
 * +998 90 123 45 67 → +998 90 *** ** 67
 */
export function maskPhone(phone: string): string {
  const cleaned = phone.replace(/\s/g, '');
  if (cleaned.length >= 10) {
    return `${cleaned.slice(0, 7)}***${cleaned.slice(-2)}`;
  }
  return phone;
}

/**
 * Validates risk score is within 0–100
 */
export function validateRiskScore(score: number): boolean {
  return score >= 0 && score <= 100;
}

/**
 * Sanitizes user input to prevent XSS
 */
export function sanitizeInput(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}
