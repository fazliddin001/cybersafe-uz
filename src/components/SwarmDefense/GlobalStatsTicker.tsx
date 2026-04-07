'use client';
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGlobalDefenseStore } from '@/store/useGlobalDefenseStore';

function formatNumber(n: number): string {
  return n.toLocaleString('ru-RU').replace(/,/g, ' ');
}

export default function GlobalStatsTicker() {
  const { activeNodes, threatsNeutralizedToday, triggerSwarmEvent } = useGlobalDefenseStore();

  useEffect(() => {
    const interval = setInterval(() => {
      triggerSwarmEvent();
    }, 4000);
    return () => clearInterval(interval);
  }, [triggerSwarmEvent]);

  const stats = [
    {
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
      label: 'Faol Tugunlar',
      value: formatNumber(activeNodes),
      color: '#1FD6FF',
    },
    {
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      ),
      label: 'Bugun Zararsizlantirildi',
      value: formatNumber(threatsNeutralizedToday),
      color: '#00FF9D',
    },
    {
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      label: "O\'rtacha Reaksiya Vaqti",
      value: '0.8 soniya',
      color: '#FFC857',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-xl px-4 py-3"
      style={{
        background: 'rgba(3,7,18,0.9)',
        border: '1px solid rgba(31,214,255,0.1)',
        backdropFilter: 'blur(16px)',
      }}
    >
      <div className="grid grid-cols-3 divide-x"
        style={{ divideColor: 'rgba(31,214,255,0.08)' }}>
        {stats.map((stat, i) => (
          <div key={i} className={`flex items-center gap-3 ${i === 0 ? 'pr-4' : i === 1 ? 'px-4' : 'pl-4'}`}>
            <div className="flex-shrink-0" style={{ color: stat.color }}>{stat.icon}</div>
            <div className="min-w-0">
              <motion.div
                key={stat.value}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                className="text-sm font-black font-mono tracking-tight"
                style={{
                  color: stat.color,
                  textShadow: `0 0 12px ${stat.color}60`,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {stat.value}
              </motion.div>
              <div className="text-xs truncate" style={{ color: 'rgba(155,181,201,0.45)' }}>
                {stat.label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
