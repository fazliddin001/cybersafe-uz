'use client';
import React, { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { liveSocketService, type LiveEvent, type LiveConnectionState } from '@/services/liveSocket';
import LiveConnectionStatus from './LiveConnectionStatus';
import LiveFeed from './LiveFeed';
import LiveTimeline from './LiveTimeline';
import LiveTimer from './LiveTimer';
import LiveAlertPanel from './LiveAlertPanel';

const MAX_EVENTS = 50;

export default function LiveMain() {
  const [connectionState, setConnectionState] = useState<LiveConnectionState>('disconnected');
  const [events, setEvents] = useState<LiveEvent[]>([]);
  const [activeCallEvent, setActiveCallEvent] = useState<LiveEvent | null>(null);
  const [escalatedEvent, setEscalatedEvent] = useState<LiveEvent | null>(null);
  const [callDuration, setCallDuration] = useState(0);
  const [isEscalated, setIsEscalated] = useState(false);
  const [activeTab, setActiveTab] = useState<'feed' | 'timeline'>('feed');
  const [blockedNumbers, setBlockedNumbers] = useState<string[]>([]);
  const callTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // ─── Connect on mount ──────────────────────────────────────

  useEffect(() => {
    const unsubConn = liveSocketService.onConnectionChange(setConnectionState);
    const unsubEvent = liveSocketService.onEvent(handleLiveEvent);
    liveSocketService.connect();

    return () => {
      unsubConn();
      unsubEvent();
      liveSocketService.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ─── Event handler ─────────────────────────────────────────

  const handleLiveEvent = useCallback((event: LiveEvent) => {
    setEvents(prev => [event, ...prev].slice(0, MAX_EVENTS));

    if (event.type === 'call.started') {
      setActiveCallEvent(event);
      setCallDuration(0);
      setIsEscalated(false);
      setEscalatedEvent(null);
      startCallTimer();
    }

    if (event.type === 'call.timer') {
      setCallDuration(event.duration ?? 0);
    }

    if (event.type === 'call.escalated') {
      setIsEscalated(true);
      setEscalatedEvent(event);
      setCallDuration(event.duration ?? 2);
      stopCallTimer();
    }

    if (event.type === 'call.ended') {
      setActiveCallEvent(null);
      setCallDuration(0);
      setIsEscalated(false);
      stopCallTimer();
    }
  }, []);

  const startCallTimer = useCallback(() => {
    stopCallTimer();
    callTimerRef.current = setInterval(() => {
      setCallDuration(prev => prev + 1);
    }, 1000);
  }, []);

  const stopCallTimer = useCallback(() => {
    if (callTimerRef.current) {
      clearInterval(callTimerRef.current);
      callTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => stopCallTimer();
  }, [stopCallTimer]);

  // ─── Actions ───────────────────────────────────────────────

  const handleBlock = useCallback((phone: string) => {
    setBlockedNumbers(prev => [...prev, phone]);
    setEscalatedEvent(null);
    setActiveCallEvent(null);
    setIsEscalated(false);
    stopCallTimer();
    setEvents(prev => [{
      id: `live-block-${Date.now()}`,
      type: 'blocklist.updated',
      level: 'safe',
      title: 'Raqam bloklandi',
      message: `${phone} muvaffaqiyatli bloklandi.`,
      phone,
      timestamp: new Date().toISOString(),
    }, ...prev].slice(0, MAX_EVENTS));
  }, [stopCallTimer]);

  const handleIgnore = useCallback(() => {
    setEscalatedEvent(null);
    setActiveCallEvent(null);
    setIsEscalated(false);
    stopCallTimer();
  }, [stopCallTimer]);

  const handleReview = useCallback((event: LiveEvent) => {
    // In production: open threat detail modal
    console.info('[LiveMain] Review event:', event);
  }, []);

  const handleReconnect = useCallback(() => {
    liveSocketService.disconnect();
    setTimeout(() => liveSocketService.connect(), 500);
  }, []);

  const handleTriggerDemo = useCallback(() => {
    liveSocketService.triggerDemoCall();
  }, []);

  // ─── Stats ─────────────────────────────────────────────────

  const dangerCount = events.filter(e => e.level === 'danger' || e.level === 'critical').length;
  const suspiciousCount = events.filter(e => e.level === 'suspicious').length;

  return (
    <div className="space-y-5">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <motion.div
              className="w-2.5 h-2.5 rounded-full bg-red-500"
              animate={{ opacity: [1, 0.3, 1], scale: [1, 1.3, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />
            <h1 className="text-xl font-bold text-white">Live Monitoring</h1>
          </div>
          <p className="text-sm" style={{ color: 'rgba(155,181,201,0.6)' }}>
            Real-time WebSocket orqali tahdidlarni kuzatish
          </p>
        </div>

        {/* Demo trigger button */}
        {liveSocketService.isDemo() && (
          <motion.button
            onClick={handleTriggerDemo}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all"
            style={{
              background: 'rgba(255,77,94,0.1)',
              border: '1px solid rgba(255,77,94,0.25)',
              color: '#FF4D5E',
            }}
            whileHover={{ background: 'rgba(255,77,94,0.18)' }}
            whileTap={{ scale: 0.95 }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            Demo qo&apos;ng&apos;iroq
          </motion.button>
        )}
      </div>

      {/* Connection status */}
      <LiveConnectionStatus state={connectionState} onReconnect={handleReconnect} />

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Jami hodisalar', value: events.length, color: '#1FD6FF' },
          { label: 'Xavfli', value: dangerCount, color: '#FF4D5E' },
          { label: 'Shubhali', value: suspiciousCount, color: '#FFB800' },
        ].map(stat => (
          <div key={stat.label}
            className="rounded-xl p-3 text-center"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="text-xl font-bold" style={{ color: stat.color }}>{stat.value}</div>
            <div className="text-xs mt-0.5" style={{ color: 'rgba(155,181,201,0.55)' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Active call section */}
      <AnimatePresence>
        {activeCallEvent && (
          <motion.div
            key="active-call"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="rounded-2xl p-5"
            style={{
              background: 'linear-gradient(135deg, rgba(31,214,255,0.06) 0%, rgba(0,0,0,0.3) 100%)',
              border: '1px solid rgba(31,214,255,0.2)',
            }}
          >
            <div className="flex items-center gap-2 mb-4">
              <motion.div
                className="w-2 h-2 rounded-full bg-red-500"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
              <span className="text-sm font-semibold text-white">Faol qo&apos;ng&apos;iroq sessiyasi</span>
              <span className="text-xs px-2 py-0.5 rounded-full ml-auto"
                style={{ background: 'rgba(255,77,94,0.12)', color: '#FF4D5E', border: '1px solid rgba(255,77,94,0.2)' }}>
                DEMO
              </span>
            </div>
            <div className="flex justify-center">
              <LiveTimer
                duration={callDuration}
                isEscalated={isEscalated}
                phone={activeCallEvent.phone}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Escalation alert panel */}
      <LiveAlertPanel
        event={escalatedEvent}
        onBlock={handleBlock}
        onIgnore={handleIgnore}
        onReview={handleReview}
      />

      {/* Blocked numbers notice */}
      <AnimatePresence>
        {blockedNumbers.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl"
            style={{ background: 'rgba(0,255,157,0.06)', border: '1px solid rgba(0,255,157,0.18)' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00FF9D" strokeWidth="2" strokeLinecap="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            <span className="text-xs" style={{ color: '#00FF9D' }}>
              {blockedNumbers.length} ta raqam bloklandi: {blockedNumbers.slice(-2).join(', ')}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tab switcher */}
      <div className="flex gap-1 p-1 rounded-xl"
        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
        {(['feed', 'timeline'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="flex-1 py-2 rounded-lg text-sm font-medium transition-all"
            style={{
              background: activeTab === tab ? 'rgba(31,214,255,0.12)' : 'transparent',
              color: activeTab === tab ? '#1FD6FF' : 'rgba(155,181,201,0.5)',
              border: activeTab === tab ? '1px solid rgba(31,214,255,0.2)' : '1px solid transparent',
            }}
          >
            {tab === 'feed' ? 'Live Feed' : 'Vaqt jadvali'}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="rounded-2xl p-4"
        style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
        <AnimatePresence mode="wait">
          {activeTab === 'feed' ? (
            <motion.div key="feed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <LiveFeed events={events} />
            </motion.div>
          ) : (
            <motion.div key="timeline" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <LiveTimeline events={events} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Demo disclaimer */}
      {liveSocketService.isDemo() && (
        <div className="rounded-xl p-3 text-center"
          style={{ background: 'rgba(255,184,0,0.04)', border: '1px solid rgba(255,184,0,0.12)' }}>
          <p className="text-xs" style={{ color: 'rgba(255,184,0,0.6)' }}>
            ⚠️ Demo rejimi: 2 soniyalik eskalatsiya mantiqiy simulyatsiya. Haqiqiy qo&apos;ng&apos;iroq monitoringi uchun Django Channels backend va mobil infratuzilma talab qilinadi.
          </p>
        </div>
      )}
    </div>
  );
}
