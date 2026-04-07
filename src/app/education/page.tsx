import React from 'react';
import AppLayout from '@/components/AppLayout';
import SecurityTipsGrid from './components/SecurityTipsGrid';
import TipCategories from './components/TipCategories';
import BankConnectors from './components/BankConnectors';
import CallProtectionDemo from './components/CallProtectionDemo';
import ScamScenarioDemo from './components/ScamScenarioDemo';

export default function EducationPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Xavfsizlik Ta'limi</h1>
          <p className="text-muted-foreground">
            Raqamli firibgarlikdan himoyalanish bo'yicha amaliy bilimlar va maslahatlar
          </p>
        </div>

        {/* Qanday aldashadi? — Scam Scenario Demo */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold" style={{ color: '#EAF6FF' }}>🎭 Qanday aldashadi?</h2>
            <span
              className="px-2 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider"
              style={{
                background: 'rgba(31,214,255,0.1)',
                border: '1px solid rgba(31,214,255,0.25)',
                color: '#1FD6FF',
              }}
            >
              Yangi
            </span>
          </div>
          <p className="text-sm" style={{ color: '#6E8399' }}>
            O'zbekistonda keng tarqalgan firibgarlik usullarini interaktiv simulyatsiya orqali o'rganing
          </p>
          <ScamScenarioDemo />
        </div>

        {/* Call Protection Demo Widget */}
        <div className="space-y-2">
          <h2 className="text-lg font-semibold" style={{ color: '#EAF6FF' }}>📱 Qo'ng'iroq Himoyasi — Demo</h2>
          <p className="text-sm" style={{ color: '#6E8399' }}>
            Shubhali qo'ng'iroq aniqlanganda CyberSafe qanday ishlashini ko'ring
          </p>
          <CallProtectionDemo />
        </div>

        {/* Tip Categories */}
        <TipCategories />

        {/* Security Tips Grid */}
        <SecurityTipsGrid />

        {/* Bank Connectors Section */}
        <BankConnectors />
      </div>
    </AppLayout>
  );
}
