'use client';
import React, { useState } from 'react';

export default function SearchAndFilter() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('Barchasi');

  const filters = [
    { label: 'Barchasi', color: '#1FD6FF' },
    { label: 'Yuqori xavf', color: '#FF4D5E' },
    { label: "O\'rtacha", color: '#FFC857' },
    { label: 'Past', color: '#00FF9D' },
  ];

  return (
    <div
      className="rounded-xl p-5"
      style={{
        background: 'rgba(10, 22, 40, 0.7)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(31, 214, 255, 0.1)',
      }}
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6E8399" strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Raqam qidirish..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all"
            style={{
              background: 'rgba(31, 214, 255, 0.04)',
              border: '1px solid rgba(31, 214, 255, 0.12)',
              color: '#EAF6FF',
            }}
            onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(31, 214, 255, 0.4)'; }}
            onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(31, 214, 255, 0.12)'; }}
          />
        </div>

        {/* Filter Chips */}
        <div className="flex items-center gap-2 flex-wrap">
          {filters?.map((filter) => {
            const isActive = selectedFilter === filter?.label;
            return (
              <button
                key={`filter-${filter?.label}`}
                onClick={() => setSelectedFilter(filter?.label)}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200"
                style={{
                  background: isActive ? `rgba(${filter?.color === '#1FD6FF' ? '31,214,255' : filter?.color === '#FF4D5E' ? '255,77,94' : filter?.color === '#FFC857' ? '255,200,87' : '0,255,157'}, 0.15)` : 'rgba(31, 214, 255, 0.04)',
                  border: `1px solid ${isActive ? filter?.color + '50' : 'rgba(31, 214, 255, 0.12)'}`,
                  color: isActive ? filter?.color : '#6E8399',
                }}
              >
                {filter?.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}