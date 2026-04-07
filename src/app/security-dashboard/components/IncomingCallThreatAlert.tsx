'use client';
import React, { useState, useEffect } from 'react';

interface ThreatAlertProps {
  onDismiss?: () => void;
  onThreatDetected?: (number: string, type: string) => void;
}

const SUSPICIOUS_NUMBERS = [
  { number: '+998 71 200 00 01', type: 'Soxta bank xodimi', risk: 94 },
  { number: '+998 90 777 88 99', type: 'Fishing hujumi', risk: 88 },
  { number: '+998 33 456 78 90', type: 'Ijtimoiy muhandislik', risk: 91 },
];

export default function IncomingCallThreatAlert({ onDismiss, onThreatDetected }: ThreatAlertProps) {
  const [showAlert, setShowAlert] = useState(false);
  const [currentCall, setCurrentCall] = useState(SUSPICIOUS_NUMBERS[0]);
  const [isBlocked, setIsBlocked] = useState(false);
  const [countdown, setCountdown] = useState(15);
  const [pulseRing, setPulseRing] = useState(true);
  const [simulating, setSimulating] = useState(false);

  // Simulate incoming call after 2 seconds on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      const randomCall = SUSPICIOUS_NUMBERS[Math.floor(Math.random() * SUSPICIOUS_NUMBERS.length)];
      setCurrentCall(randomCall);
      setShowAlert(true);
      setIsBlocked(false);
      setCountdown(15);
      onThreatDetected?.(randomCall.number, randomCall.type);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Countdown timer when alert is showing
  useEffect(() => {
    if (!showAlert || isBlocked) return;
    if (countdown <= 0) {
      handleAutoBlock();
      return;
    }
    const t = setInterval(() => setCountdown((c) => c - 1), 1000);
    return () => clearInterval(t);
  }, [showAlert, countdown, isBlocked]);

  const handleAutoBlock = () => {
    setIsBlocked(true);
    setPulseRing(false);
    setTimeout(() => {
      setShowAlert(false);
      onDismiss?.();
    }, 2500);
  };

  const handleManualBlock = () => {
    setIsBlocked(true);
    setPulseRing(false);
    setTimeout(() => {
      setShowAlert(false);
      onDismiss?.();
    }, 2000);
  };

  const handleSimulate = () => {
    if (simulating) return;
    setSimulating(true);
    const randomCall = SUSPICIOUS_NUMBERS[Math.floor(Math.random() * SUSPICIOUS_NUMBERS.length)];
    setCurrentCall(randomCall);
    setIsBlocked(false);
    setCountdown(15);
    setPulseRing(true);
    setShowAlert(true);
    setSimulating(false);
    onThreatDetected?.(randomCall.number, randomCall.type);
  };

  const riskColor = currentCall.risk >= 90 ? '#FF4D5E' : '#FFC857';
  const riskLabel = currentCall.risk >= 90 ? 'KRITIK XAVF' : 'YUQORI XAVF';

  return (
    <>
      {/* Simulate Button Card */}
      <div
        className="rounded-xl p-5 flex items-center justify-between gap-4"
        style={{
          background: 'rgba(10, 22, 40, 0.8)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 77, 94, 0.2)',
        }}
      >
        <div className="flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(255, 77, 94, 0.1)', border: '1px solid rgba(255, 77, 94, 0.3)' }}
          >
            <span className="text-2xl">📞</span>
          </div>
          <div>
            <h3 className="font-semibold text-sm" style={{ color: '#EAF6FF' }}>
              Kiruvchi Qo'ng'iroq Himoyasi
            </h3>
            <p className="text-xs mt-0.5" style={{ color: '#6E8399' }}>
              Noma'lum raqamdan qo'ng'iroq kelganda avtomatik signal yoqiladi
            </p>
          </div>
        </div>
        <button
          onClick={handleSimulate}
          className="flex-shrink-0 px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200"
          style={{
            background: 'linear-gradient(135deg, rgba(255,77,94,0.2) 0%, rgba(255,77,94,0.1) 100%)',
            border: '1px solid rgba(255, 77, 94, 0.4)',
            color: '#FF4D5E',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(255,77,94,0.3) 0%, rgba(255,77,94,0.2) 100%)';
            e.currentTarget.style.boxShadow = '0 0 16px rgba(255,77,94,0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(255,77,94,0.2) 0%, rgba(255,77,94,0.1) 100%)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          ▶ Simulyatsiya
        </button>
      </div>

      {/* Full-Screen Threat Alert Overlay */}
      {showAlert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{
            background: 'rgba(3, 7, 18, 0.92)',
            backdropFilter: 'blur(12px)',
          }}
        >
          {/* Background pulse effect */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(ellipse at 50% 50%, ${riskColor}08 0%, transparent 70%)`,
              animation: pulseRing ? 'pulse-threat 2s ease-in-out infinite' : 'none',
            }}
          />

          <div
            className="relative w-full max-w-md rounded-2xl overflow-hidden"
            style={{
              background: 'rgba(10, 22, 40, 0.95)',
              border: `1px solid ${riskColor}50`,
              boxShadow: `0 0 60px ${riskColor}20, 0 0 120px ${riskColor}10, 0 24px 64px rgba(0,0,0,0.8)`,
            }}
          >
            {/* Top danger bar */}
            <div
              className="h-1 w-full"
              style={{
                background: `linear-gradient(90deg, transparent, ${riskColor}, transparent)`,
                animation: pulseRing ? 'shimmer 2s linear infinite' : 'none',
              }}
            />

            {/* Header */}
            <div
              className="px-6 py-4 flex items-center justify-between"
              style={{ borderBottom: `1px solid ${riskColor}20` }}
            >
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{
                    background: riskColor,
                    boxShadow: `0 0 8px ${riskColor}`,
                    animation: pulseRing ? 'pulse-threat 1s ease-in-out infinite' : 'none',
                  }}
                />
                <span className="text-xs font-bold tracking-widest uppercase" style={{ color: riskColor }}>
                  {riskLabel}
                </span>
              </div>
              {!isBlocked && (
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold font-mono"
                  style={{
                    background: `${riskColor}15`,
                    border: `1px solid ${riskColor}40`,
                    color: riskColor,
                  }}
                >
                  {countdown}
                </div>
              )}
            </div>

            {/* Main content */}
            <div className="px-6 py-6 space-y-6">
              {/* Caller visual */}
              <div className="flex flex-col items-center gap-4">
                <div className="relative">
                  {/* Pulse rings */}
                  {pulseRing && (
                    <>
                      <div
                        className="absolute inset-0 rounded-full"
                        style={{
                          border: `2px solid ${riskColor}30`,
                          animation: 'ring-expand 2s ease-out infinite',
                          transform: 'scale(1.5)',
                        }}
                      />
                      <div
                        className="absolute inset-0 rounded-full"
                        style={{
                          border: `2px solid ${riskColor}20`,
                          animation: 'ring-expand 2s ease-out infinite 0.7s',
                          transform: 'scale(1.5)',
                        }}
                      />
                    </>
                  )}
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center"
                    style={{
                      background: `${riskColor}10`,
                      border: `2px solid ${riskColor}50`,
                      boxShadow: `0 0 24px ${riskColor}20`,
                    }}
                  >
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={riskColor} strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.77a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                </div>

                <div className="text-center space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#6E8399' }}>
                    Kiruvchi Qo'ng'iroq
                  </p>
                  <p className="text-2xl font-bold font-mono" style={{ color: '#EAF6FF' }}>
                    {currentCall.number}
                  </p>
                  <div
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg"
                    style={{ background: `${riskColor}10`, border: `1px solid ${riskColor}30` }}
                  >
                    <span className="text-xs font-semibold" style={{ color: riskColor }}>
                      ⚠ {currentCall.type}
                    </span>
                  </div>
                </div>
              </div>

              {/* Risk score bar */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium" style={{ color: '#6E8399' }}>Xavf darajasi</span>
                  <span className="text-sm font-bold font-mono" style={{ color: riskColor }}>{currentCall.risk}%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{
                      width: `${currentCall.risk}%`,
                      background: `linear-gradient(90deg, ${riskColor}80, ${riskColor})`,
                      boxShadow: `0 0 8px ${riskColor}60`,
                    }}
                  />
                </div>
              </div>

              {/* Warning message */}
              {!isBlocked ? (
                <div
                  className="rounded-xl p-4 space-y-2"
                  style={{ background: `${riskColor}08`, border: `1px solid ${riskColor}20` }}
                >
                  <p className="text-sm font-semibold" style={{ color: riskColor }}>
                    ⚠ Diqqat! Xavfli qo'ng'iroq aniqlandi
                  </p>
                  <p className="text-xs leading-relaxed" style={{ color: '#9BB5C9' }}>
                    Bu raqam <strong style={{ color: '#EAF6FF' }}>hacker tomonidan</strong> sizning bank hisobingizni o'g'irlash uchun ishlatilishi mumkin. Bitta ko'tarish orqali ma'lumotlaringiz xavf ostida qolishi mumkin.
                  </p>
                  <p className="text-xs font-semibold" style={{ color: '#FFC857' }}>
                    🕐 {countdown} soniyada avtomatik bloklanadi
                  </p>
                </div>
              ) : (
                <div
                  className="rounded-xl p-4 text-center space-y-1"
                  style={{ background: 'rgba(0, 255, 157, 0.06)', border: '1px solid rgba(0, 255, 157, 0.2)' }}
                >
                  <p className="text-sm font-semibold" style={{ color: '#00FF9D' }}>
                    ✓ Raqam muvaffaqiyatli bloklandi
                  </p>
                  <p className="text-xs" style={{ color: '#6E8399' }}>
                    Jamiyat himoyasi faollashtirildi
                  </p>
                </div>
              )}

              {/* Action buttons */}
              {!isBlocked && (
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={handleManualBlock}
                    className="py-3 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2"
                    style={{
                      background: 'linear-gradient(135deg, #FF4D5E 0%, #FF2D3E 100%)',
                      color: '#fff',
                      boxShadow: '0 4px 16px rgba(255, 77, 94, 0.3)',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 4px 24px rgba(255, 77, 94, 0.5)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 4px 16px rgba(255, 77, 94, 0.3)'; }}
                  >
                    🚫 Bloklash
                  </button>
                  <button
                    onClick={() => { setShowAlert(false); onDismiss?.(); }}
                    className="py-3 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 border"
                    style={{
                      borderColor: 'rgba(155, 181, 201, 0.2)',
                      color: '#9BB5C9',
                      background: 'rgba(155, 181, 201, 0.05)',
                    }}
                  >
                    ✕ Yopish
                  </button>
                </div>
              )}
            </div>

            {/* Bottom scanner line */}
            <div
              className="h-px w-full"
              style={{
                background: `linear-gradient(90deg, transparent, ${riskColor}40, transparent)`,
              }}
            />
          </div>
        </div>
      )}
    </>
  );
}
