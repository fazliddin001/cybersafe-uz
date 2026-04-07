'use client';
import React from 'react';
import AppLayout from '@/components/AppLayout';
import LiveMain from './components/LiveMain';
import LiveThreatMap from '@/components/NextGen2026/LiveThreatMap';

export default function LivePage() {
  return (
    <AppLayout>
      <LiveMain />
      <div className="mt-6">
        <LiveThreatMap />
      </div>
    </AppLayout>
  );
}
