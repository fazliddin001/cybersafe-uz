'use client';
import React from 'react';
import { UZBEKISTAN_BANK_CONNECTORS, getConnectorStatusLabel } from '@/utils/bankData';

export default function BankConnectors() {
  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold" style={{ color: '#EAF6FF' }}>Bank Konnektorlari</h2>
          <p className="text-sm mt-1" style={{ color: '#6E8399' }}>
            O'zbekiston banklari bilan integratsiya holati
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg flex-shrink-0" style={{ background: 'rgba(255, 200, 87, 0.08)', border: '1px solid rgba(255, 200, 87, 0.25)' }}>
          <span className="text-sm">⚠</span>
          <span className="text-xs font-semibold" style={{ color: '#FFC857' }}>Demo rejimi</span>
        </div>
      </div>

      {/* Demo Notice */}
      <div className="rounded-xl p-4" style={{ background: 'rgba(31, 214, 255, 0.05)', border: '1px solid rgba(31, 214, 255, 0.15)' }}>
        <div className="flex items-start gap-3">
          <span className="text-lg flex-shrink-0">🛡</span>
          <div>
            <p className="text-sm font-semibold mb-1" style={{ color: '#EAF6FF' }}>Arxitektura tayyor, integratsiya kutilmoqda</p>
            <p className="text-xs leading-relaxed" style={{ color: '#9BB5C9' }}>
              CyberSafe-UZ O'zbekistondagi barcha litsenziyalangan banklar bilan ishlashga tayyor arxitekturaga ega.
              Haqiqiy integratsiya uchun har bir bank bilan rasmiy shartnoma va xavfsizlik auditi talab etiladi.
            </p>
          </div>
        </div>
      </div>

      {/* Connectors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {UZBEKISTAN_BANK_CONNECTORS?.map((bank) => {
          const statusInfo = getConnectorStatusLabel(bank?.status);
          const colorMap: Record<string, { color: string; bg: string; border: string }> = {
            success: { color: '#00FF9D', bg: 'rgba(0, 255, 157, 0.1)', border: 'rgba(0, 255, 157, 0.3)' },
            warning: { color: '#FFC857', bg: 'rgba(255, 200, 87, 0.1)', border: 'rgba(255, 200, 87, 0.3)' },
            danger: { color: '#FF4D5E', bg: 'rgba(255, 77, 94, 0.1)', border: 'rgba(255, 77, 94, 0.3)' },
            primary: { color: '#1FD6FF', bg: 'rgba(31, 214, 255, 0.1)', border: 'rgba(31, 214, 255, 0.3)' },
            muted: { color: '#6E8399', bg: 'rgba(110, 131, 153, 0.1)', border: 'rgba(110, 131, 153, 0.3)' },
          };
          const sCfg = colorMap[statusInfo?.color] || colorMap['muted'];

          return (
            <div
              key={bank?.id}
              className="rounded-xl p-5 transition-all duration-300"
              style={{
                background: 'rgba(10, 22, 40, 0.7)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(31, 214, 255, 0.1)',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(31, 214, 255, 0.25)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(31, 214, 255, 0.1)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              {/* Bank Header */}
              <div className="flex items-start justify-between gap-2 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg" style={{ background: 'rgba(31, 214, 255, 0.08)', border: '1px solid rgba(31, 214, 255, 0.15)' }}>
                    🏦
                  </div>
                  <div>
                    <p className="font-semibold text-sm" style={{ color: '#EAF6FF' }}>{bank?.bankName}</p>
                    <p className="text-xs font-mono" style={{ color: '#6E8399' }}>{bank?.bankCode}</p>
                  </div>
                </div>
                <span className="text-xs px-2 py-1 rounded-full font-semibold flex-shrink-0" style={{ background: sCfg.bg, color: sCfg.color, border: `1px solid ${sCfg.border}` }}>
                  {statusInfo?.label}
                </span>
              </div>

              {/* Features */}
              <div className="space-y-2 mb-3">
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#6E8399' }}>Xususiyatlar</p>
                <div className="flex flex-wrap gap-1">
                  {bank?.verificationFeatures?.slice(0, 3)?.map((feature) => (
                    <span key={feature} className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(31, 214, 255, 0.05)', color: '#9BB5C9', border: '1px solid rgba(31, 214, 255, 0.1)' }}>
                      {feature?.replace(/_/g, ' ')}
                    </span>
                  ))}
                </div>
              </div>

              {/* Webhook */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm">{bank?.webhookSupport ? '✓' : '✗'}</span>
                <span className="text-xs" style={{ color: bank?.webhookSupport ? '#00FF9D' : '#6E8399' }}>
                  Webhook: {bank?.webhookSupport ? "Qo'llab-quvvatlanadi" : "Qo'llab-quvvatlanmaydi"}
                </span>
              </div>

              {/* Notes */}
              <p className="text-xs italic pt-3 border-t" style={{ color: '#6E8399', borderColor: 'rgba(31, 214, 255, 0.06)' }}>
                {bank?.notes}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
