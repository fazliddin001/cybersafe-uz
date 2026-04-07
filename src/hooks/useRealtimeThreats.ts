'use client';
// ============================================================
// CyberSafe-UZ — Realtime Threats Hook
// Manages WebSocket connection and incoming threat events
// ============================================================

import { useEffect, useCallback } from 'react';
import { socketService } from '@/services/socket';
import type { RealtimeEvent, ConnectionState } from '@/types';
import { logger } from '@/lib/logger';

interface UseRealtimeThreatsOptions {
  onEvent?: (event: RealtimeEvent) => void;
  onConnectionChange?: (state: ConnectionState) => void;
  autoConnect?: boolean;
}

export function useRealtimeThreats({
  onEvent,
  onConnectionChange,
  autoConnect = true,
}: UseRealtimeThreatsOptions = {}) {
  const handleEvent = useCallback(
    (event: RealtimeEvent) => {
      logger.info('Realtime event received', { type: event.type, priority: event.priority });
      onEvent?.(event);
    },
    [onEvent]
  );

  const handleConnectionChange = useCallback(
    (state: ConnectionState) => {
      logger.info('Connection state changed', { state });
      onConnectionChange?.(state);
    },
    [onConnectionChange]
  );

  useEffect(() => {
    if (!autoConnect) return;

    const unsubscribeEvent = socketService.onEvent(handleEvent);
    const unsubscribeState = socketService.onConnectionStateChange(handleConnectionChange);

    socketService.connect();

    return () => {
      unsubscribeEvent();
      unsubscribeState();
    };
  }, [autoConnect, handleEvent, handleConnectionChange]);

  const connect = useCallback(() => socketService.connect(), []);
  const disconnect = useCallback(() => socketService.disconnect(), []);
  const reconnect = useCallback(() => socketService.reconnect(), []);

  return { connect, disconnect, reconnect };
}
