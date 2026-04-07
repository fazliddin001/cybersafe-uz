import React from 'react';
import AppLayout from '@/components/AppLayout';
import BlockedNumbersGrid from './components/BlockedNumbersGrid';
import SearchAndFilter from './components/SearchAndFilter';

export default function BlockedNumbers() {
  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Bloklangan Raqamlar</h1>
          <p className="text-muted-foreground">Sizning bloklangan va tizim tomonidan bloklangan barcha raqamlar</p>
        </div>

        {/* Search and Filter */}
        <SearchAndFilter />

        {/* Blocked Numbers Grid */}
        <BlockedNumbersGrid />
      </div>
    </AppLayout>
  );
}