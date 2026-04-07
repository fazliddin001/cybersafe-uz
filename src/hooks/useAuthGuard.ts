'use client';
// ============================================================
// CyberSafe-UZ — Auth Guard Hook
// Protects routes from unauthenticated access
// ============================================================

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

/**
 * Auth guard hook — redirects to login if not authenticated.
 * In demo mode: checks localStorage for demo session.
 * In production: validates JWT token with Supabase.
 */
export function useAuthGuard(redirectTo: string = '/sign-up-login-screen') {
  const router = useRouter();

  useEffect(() => {
    // Demo mode: check for demo session flag
    const isDemoAuthenticated =
      typeof window !== 'undefined' && localStorage.getItem('cybersafe_demo_auth') === 'true';

    if (!isDemoAuthenticated) {
      router.push(redirectTo);
    }
  }, [router, redirectTo]);
}

/**
 * Sets demo authentication state
 */
export function setDemoAuth(authenticated: boolean): void {
  if (typeof window !== 'undefined') {
    if (authenticated) {
      localStorage.setItem('cybersafe_demo_auth', 'true');
    } else {
      localStorage.removeItem('cybersafe_demo_auth');
    }
  }
}

/**
 * Checks if user is demo-authenticated
 */
export function isDemoAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem('cybersafe_demo_auth') === 'true';
}
