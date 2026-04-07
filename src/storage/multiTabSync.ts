/**
 * CyberSafe-UZ — Multi-Tab Synchronization
 * Uses BroadcastChannel API for instant cross-tab state sync.
 * Falls back gracefully in environments without BroadcastChannel.
 */

export type SyncMessageType =
  | 'THREAT_REPORTED' |'THREAT_RESOLVED' |'NUMBER_BLOCKED' |'SESSION_CREATED' |'SESSION_CLOSED' |'USER_LOGGED_IN' |'USER_LOGGED_OUT' |'DATA_CLEARED' |'ANALYSIS_COMPLETE';

export interface SyncMessage {
  type: SyncMessageType;
  payload: unknown;
  tabId: string;
  timestamp: number;
}

const CHANNEL_NAME = 'cybersafe-uz-sync';
const TAB_ID = `tab-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

let channel: BroadcastChannel | null = null;
let userCallback: ((msg: SyncMessage) => void) | null = null;

export function createSyncChannel(callback: (msg: SyncMessage) => void): void {
  if (typeof window === 'undefined' || !('BroadcastChannel' in window)) return;

  userCallback = callback;

  if (channel) {
    channel.close();
  }

  channel = new BroadcastChannel(CHANNEL_NAME);

  channel.onmessage = (event: MessageEvent<SyncMessage>) => {
    const msg = event.data;
    // Ignore messages from this same tab
    if (msg.tabId === TAB_ID) return;
    userCallback?.(msg);
  };

  channel.onmessageerror = (err) => {
    console.warn('[CyberSafe Sync] Message error:', err);
  };
}

export function sendSyncMessage(type: SyncMessageType, payload: unknown = null): void {
  if (!channel) return;

  const msg: SyncMessage = {
    type,
    payload,
    tabId: TAB_ID,
    timestamp: Date.now(),
  };

  try {
    channel.postMessage(msg);
  } catch (err) {
    console.warn('[CyberSafe Sync] Failed to send message:', err);
  }
}

export function closeSyncChannel(): void {
  if (channel) {
    channel.close();
    channel = null;
  }
  userCallback = null;
}

export function getTabId(): string {
  return TAB_ID;
}
