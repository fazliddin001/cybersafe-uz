'use client';
import React from 'react';
import AppLayout from '@/components/AppLayout';
import ErrorBoundary from '@/components/ErrorBoundary';
import SecurityScoreCard from './components/SecurityScoreCard';
import MetricsGrid from './components/MetricsGrid';
import RecentCallsTable from './components/RecentCallsTable';
import ThreatTimeline from './components/ThreatTimeline';
import QuickActions from './components/QuickActions';
import IncomingCallThreatAlert from './components/IncomingCallThreatAlert';
import CommunityProtectionNetwork from './components/CommunityProtectionNetwork';
import { ToastProvider, SoundToggleButton, useToast } from './components/ToastNotifications';
import SystemStatus from './components/SystemStatus';
import AIInsightCard from './components/AIInsightCard';
import NationalSwarmRadar from '@/components/SwarmDefense/NationalSwarmRadar';
import PersonalShieldImpact from '@/components/SwarmDefense/PersonalShieldImpact';
import GlobalStatsTicker from '@/components/SwarmDefense/GlobalStatsTicker';
import LegalEvidenceCard from '@/components/SwarmDefense/LegalEvidenceCard';
import ReverseTrapModule from '@/components/SwarmDefense/ReverseTrapModule';
import AICallInterceptor from '@/components/NextGen2026/AICallInterceptor';
import { useNavStore } from '@/store/useNavStore';

function ComponentErrorFallback({ name }: { name: string }) {
  return (
    <div
      className="rounded-xl px-5 py-4 flex items-center gap-3"
      style={{
        background: 'rgba(255,77,94,0.05)',
        border: '1px solid rgba(255,77,94,0.2)',
      }}
    >
      <span className="text-lg">⚠️</span>
      <div>
        <p className="text-sm font-semibold" style={{ color: '#FF4D5E' }}>{name} yuklanmadi</p>
        <p className="text-xs mt-0.5" style={{ color: '#6E8399' }}>Bu komponent vaqtincha ishlamayapti. Sahifani yangilang.</p>
      </div>
    </div>
  );
}

function DashboardContent() {
  const { addToast } = useToast();
  const { openSafetyVideo } = useNavStore();

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">Bosh Sahifa</h1>
            <p className="text-muted-foreground">Sizning xavfsizlik holatini kuzating va tahdidlarni boshqaring</p>
          </div>
          <div className="flex items-center gap-2 pt-1">
            {/* Safety video button */}
            <button
              onClick={openSafetyVideo}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all"
              style={{
                background: 'rgba(0,255,157,0.08)',
                border: '1px solid rgba(0,255,157,0.22)',
                color: '#00FF9D',
              }}
              title="Qisqa xavfsizlik ko'rsatmasi"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00FF9D" strokeWidth="2" strokeLinecap="round">
                <circle cx="12" cy="12" r="10" />
                <polygon points="10 8 16 12 10 16 10 8" fill="#00FF9D" stroke="none" />
              </svg>
              <span className="hidden sm:inline">Qisqa xavfsizlik ko&apos;rsatmasi</span>
            </button>
            <SoundToggleButton />
          </div>
        </div>

        {/* Security Score Hero Card */}
        <ErrorBoundary fallback={<ComponentErrorFallback name="Xavfsizlik Balli" />}>
          <SecurityScoreCard />
        </ErrorBoundary>

        {/* Metrics Grid */}
        <ErrorBoundary fallback={<ComponentErrorFallback name="Metrikalar" />}>
          <MetricsGrid />
        </ErrorBoundary>

        {/* Incoming Call Threat Protection */}
        <ErrorBoundary fallback={<ComponentErrorFallback name="Kiruvchi Qo'ng'iroq Himoyasi" />}>
          <IncomingCallThreatAlert
            onThreatDetected={(number, type) =>
              addToast({
                type: 'threat',
                title: 'Tahdid Aniqlandi!',
                message: `${type} — avtomatik bloklash boshlandi.`,
                number,
              })
            }
          />
        </ErrorBoundary>

        {/* Quick Actions */}
        <ErrorBoundary fallback={<ComponentErrorFallback name="Tezkor Amallar" />}>
          <QuickActions />
        </ErrorBoundary>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <ErrorBoundary fallback={<ComponentErrorFallback name="So'nggi Qo'ng'iroqlar" />}>
              <RecentCallsTable />
            </ErrorBoundary>
          </div>
          <div className="xl:col-span-1 space-y-6">
            <ErrorBoundary fallback={<ComponentErrorFallback name="Tahdid Vaqt Chizig'i" />}>
              <ThreatTimeline />
            </ErrorBoundary>
            <ErrorBoundary fallback={<ComponentErrorFallback name="AI Tahlil" />}>
              <AIInsightCard />
            </ErrorBoundary>
          </div>
        </div>

        {/* System Status */}
        <ErrorBoundary fallback={<ComponentErrorFallback name="Tizim Holati" />}>
          <SystemStatus />
        </ErrorBoundary>

        {/* Community Protection Network */}
        <ErrorBoundary fallback={<ComponentErrorFallback name="Jamiyat Himoya Tarmog'i" />}>
          <CommunityProtectionNetwork
            onCommunityBlock={(number, blockedBy) =>
              addToast({
                type: 'community-block',
                title: 'Jamiyat Bloki Faollashdi',
                message: `${blockedBy?.toLocaleString()} foydalanuvchi tomonidan bloklandi.`,
                number,
              })
            }
            onDangerReport={(number, type) =>
              addToast({
                type: 'danger-report',
                title: 'Xavfli Raqam Xabar Qilindi',
                message: `${type} sifatida foydalanuvchilar tomonidan xabar berildi.`,
                number,
              })
            }
          />
        </ErrorBoundary>

        <NationalSwarmRadar />
        <PersonalShieldImpact />

        {/* NextGen 2026 Modules */}
        <GlobalStatsTicker />
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <LegalEvidenceCard />
          <ReverseTrapModule />
        </div>
        <AICallInterceptor />
      </div>
    </AppLayout>
  );
}

export default function SecurityDashboard() {
  return (
    <ToastProvider>
      <DashboardContent />
    </ToastProvider>
  );
}