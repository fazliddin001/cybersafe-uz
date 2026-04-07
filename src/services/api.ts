// ============================================================
// CyberSafe-UZ — API Service
// Centralized API client for all backend requests
// In production: connects to actual backend services
// ============================================================

import { logger } from '@/lib/logger';
import type { Threat } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  status: number;
}

async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        data: null,
        error: errorData.message || `HTTP ${response.status}`,
        status: response.status,
      };
    }

    const data = await response.json();
    return { data, error: null, status: response.status };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Network error';
    logger.error('API request failed', { endpoint, error: message });
    return { data: null, error: message, status: 0 };
  }
}

// ─── Phone Verification ─────────────────────────────────────

export async function sendOTP(phoneNumber: string): Promise<ApiResponse<{ sent: boolean }>> {
  // In production: calls OTP service (Eskiz.uz / Playmobile)
  logger.info('Sending OTP', { phone: phoneNumber.slice(0, 7) + '***' });
  return { data: { sent: true }, error: null, status: 200 };
}

export async function verifyOTP(
  phoneNumber: string,
  otp: string
): Promise<ApiResponse<{ verified: boolean; token?: string }>> {
  // Demo: accept any +998 number with OTP 123456
  const isValid = otp === '123456';
  if (isValid) {
    return { data: { verified: true, token: 'demo-jwt-token' }, error: null, status: 200 };
  }
  return { data: { verified: false }, error: "Noto'g'ri kod", status: 400 };
}

// ─── Threat Intelligence ────────────────────────────────────

export async function checkPhoneReputation(
  phoneNumber: string
): Promise<ApiResponse<{ riskScore: number; reports: number }>> {
  // In production: queries threat intelligence database
  logger.info('Checking phone reputation', { phone: phoneNumber.slice(0, 7) + '***' });
  return {
    data: { riskScore: Math.floor(Math.random() * 100), reports: Math.floor(Math.random() * 200) },
    error: null,
    status: 200,
  };
}

export async function reportPhoneNumber(
  phoneNumber: string,
  scamType: string,
  description?: string
): Promise<ApiResponse<{ reported: boolean }>> {
  logger.security('Phone number reported', { phone: phoneNumber.slice(0, 7) + '***', scamType });
  return { data: { reported: true }, error: null, status: 200 };
}

export async function blockPhoneNumber(
  phoneNumber: string
): Promise<ApiResponse<{ blocked: boolean }>> {
  logger.security('Phone number blocked', { phone: phoneNumber.slice(0, 7) + '***' });
  return { data: { blocked: true }, error: null, status: 200 };
}
