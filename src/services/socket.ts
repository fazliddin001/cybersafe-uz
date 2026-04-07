// ============================================================
// CyberSafe-UZ — WebSocket Service Abstraction
// Handles connection, reconnection, and event routing
// In production: connects to actual backend WebSocket server
// ============================================================

import type { ConnectionState, RealtimeEvent } from '@/types';
import { REALTIME_CONFIG } from '@/lib/constants';
import { logger } from '@/lib/logger';
import { mockRealtimeService } from './mockRealtime';

type ConnectionStateCallback = (state: ConnectionState) => void;
type EventCallback = (event: RealtimeEvent) => void;

class SocketService {
  private connectionState: ConnectionState = 'disconnected';
  private stateCallbacks: ConnectionStateCallback[] = [];
  private eventCallbacks: EventCallback[] = [];
  private reconnectAttempts = 0;
  private unsubscribeMock: (() => void) | null = null;

  /**
   * Connect to the realtime service.
   * In production: establishes WebSocket connection to backend.
   * In demo: uses mock realtime service.
   */
  connect(): void {
    if (this.connectionState === 'connected') return;

    this.setConnectionState('connecting');
    logger.info('Connecting to realtime service...');

    // Simulate connection delay
    setTimeout(() => {
      this.setConnectionState('connected');
      this.reconnectAttempts = 0;
      logger.info('Connected to realtime service (demo mode)');

      // Subscribe to mock events
      this.unsubscribeMock = mockRealtimeService.subscribe((event) => {
        this.eventCallbacks.forEach(cb => cb(event));
      });
    }, 1000);
  }

  disconnect(): void {
    this.setConnectionState('disconnected');
    if (this.unsubscribeMock) {
      this.unsubscribeMock();
      this.unsubscribeMock = null;
    }
    logger.info('Disconnected from realtime service');
  }

  reconnect(): void {
    if (this.reconnectAttempts >= REALTIME_CONFIG.MAX_RECONNECT_ATTEMPTS) {
      this.setConnectionState('error');
      logger.error('Max reconnect attempts reached');
      return;
    }

    this.reconnectAttempts++;
    logger.info(`Reconnecting... attempt ${this.reconnectAttempts}`);

    setTimeout(() => {
      this.connect();
    }, REALTIME_CONFIG.RECONNECT_INTERVAL_MS);
  }

  onConnectionStateChange(callback: ConnectionStateCallback): () => void {
    this.stateCallbacks.push(callback);
    // Immediately emit current state
    callback(this.connectionState);
    return () => {
      this.stateCallbacks = this.stateCallbacks.filter(cb => cb !== callback);
    };
  }

  onEvent(callback: EventCallback): () => void {
    this.eventCallbacks.push(callback);
    return () => {
      this.eventCallbacks = this.eventCallbacks.filter(cb => cb !== callback);
    };
  }

  getConnectionState(): ConnectionState {
    return this.connectionState;
  }

  private setConnectionState(state: ConnectionState): void {
    this.connectionState = state;
    this.stateCallbacks.forEach(cb => cb(state));
  }
}

export const socketService = new SocketService();
