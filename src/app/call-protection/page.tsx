import React from 'react';
import AppLayout from '@/components/AppLayout';
import IncomingCallCard from './components/IncomingCallCard';
import ThreatDetailsCard from './components/ThreatDetailsCard';
import HackerTrackerMap from './components/HackerTrackerMap';
import ThreatTimelineList from './components/ThreatTimelineList';

export default function CallProtection() {
  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Qo'ng'iroq Himoyasi</h1>
          <p className="text-muted-foreground">Real vaqtli tahdid aniqlash va bloklash tizimi</p>
        </div>

        {/* Incoming Call Simulation */}
        <IncomingCallCard />

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Threat Details */}
          <ThreatDetailsCard />

          {/* Hacker Tracker */}
          <HackerTrackerMap />
        </div>

        {/* Threat Timeline */}
        <ThreatTimelineList />
      </div>
    </AppLayout>
  );
}