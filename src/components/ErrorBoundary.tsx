'use client';
import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: React.ErrorInfo | null;
  retryCount: number;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

export default class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  private retryTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null, retryCount: 0 };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    this.setState({ errorInfo });
    this.props.onError?.(error, errorInfo);
    // Auto-retry once after 3 seconds for transient errors
    if (this.state.retryCount < 1) {
      this.retryTimer = setTimeout(() => {
        this.handleRetry();
      }, 3000);
    }
  }

  componentWillUnmount() {
    if (this.retryTimer) clearTimeout(this.retryTimer);
  }

  handleRetry = () => {
    if (this.retryTimer) clearTimeout(this.retryTimer);
    this.setState((prev) => ({
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: prev.retryCount + 1,
    }));
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;

      const isAutoRetrying = this.state.retryCount < 1;

      return (
        <div
          className="min-h-screen flex items-center justify-center p-6"
          style={{ background: 'linear-gradient(180deg, #030712 0%, #07111F 50%, #0A1628 100%)' }}
        >
          <div
            className="w-full max-w-md rounded-2xl overflow-hidden"
            style={{
              background: 'rgba(10, 22, 40, 0.95)',
              border: '1px solid rgba(255, 77, 94, 0.3)',
              boxShadow: '0 0 60px rgba(255,77,94,0.1), 0 24px 64px rgba(0,0,0,0.8)',
              backdropFilter: 'blur(16px)',
            }}
          >
            {/* Top bar */}
            <div
              className="h-1 w-full"
              style={{ background: 'linear-gradient(90deg, transparent, #FF4D5E, transparent)' }}
            />

            <div className="px-6 py-8 space-y-6">
              {/* Icon */}
              <div className="flex justify-center">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{
                    background: 'rgba(255, 77, 94, 0.1)',
                    border: '1px solid rgba(255, 77, 94, 0.3)',
                    boxShadow: '0 0 24px rgba(255,77,94,0.15)',
                  }}
                >
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FF4D5E" strokeWidth="2">
                    <path d="M12 9v4M12 17h.01M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  </svg>
                </div>
              </div>

              {/* Title */}
              <div className="text-center space-y-2">
                <h2 className="text-xl font-bold" style={{ color: '#EAF6FF' }}>
                  Xatolik Yuz Berdi
                </h2>
                <p className="text-sm" style={{ color: '#9BB5C9' }}>
                  {isAutoRetrying
                    ? 'AI tizimi xatolikni tuzatmoqda, 3 soniyada qayta uriniladi...' :'Sahifani yangilash yoki qayta urinish orqali muammoni hal qilish mumkin.'}
                </p>
              </div>

              {/* Error detail */}
              {this.state.error && (
                <div
                  className="rounded-lg px-4 py-3"
                  style={{ background: 'rgba(255,77,94,0.05)', border: '1px solid rgba(255,77,94,0.15)' }}
                >
                  <p className="text-xs font-mono break-all" style={{ color: '#FF4D5E' }}>
                    {this.state.error.message || 'Noma\'lum xatolik'}
                  </p>
                </div>
              )}

              {/* Auto-retry indicator */}
              {isAutoRetrying && (
                <div className="flex items-center justify-center gap-2">
                  <div
                    className="w-4 h-4 rounded-full border-2 border-t-transparent animate-spin"
                    style={{ borderColor: '#1FD6FF', borderTopColor: 'transparent' }}
                  />
                  <span className="text-xs" style={{ color: '#1FD6FF' }}>Avtomatik tuzatilmoqda...</span>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={this.handleRetry}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold transition-all duration-200"
                  style={{
                    background: 'linear-gradient(135deg, rgba(31,214,255,0.2) 0%, rgba(31,214,255,0.1) 100%)',
                    border: '1px solid rgba(31,214,255,0.4)',
                    color: '#1FD6FF',
                  }}
                >
                  🔄 Qayta Urinish
                </button>
                <button
                  onClick={() => window.location.reload()}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold transition-all duration-200"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#9BB5C9',
                  }}
                >
                  🔃 Sahifani Yangilash
                </button>
              </div>

              {/* Security note */}
              <div className="flex items-center justify-center gap-2">
                <span className="text-xs" style={{ color: '#6E8399' }}>🔒 CyberSafe himoya tizimi faol</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
