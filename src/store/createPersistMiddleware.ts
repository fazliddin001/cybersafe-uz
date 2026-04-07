/**
 * CyberSafe-UZ — Zustand IndexedDB Persist Middleware
 * Generic middleware that auto-saves/loads Zustand store slices to IndexedDB.
 * Non-blocking: uses async operations that don't freeze the UI.
 */

import { initDB } from '../storage/IndexedDB';

const STORE_NAME = 'sessions'; // reuse sessions store for generic key-value

async function idbSet(key: string, value: unknown): Promise<void> {
  try {
    const db = await initDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put({ id: `persist_${key}`, data: value, active: false });
  } catch (err) {
    console.warn('[PersistMiddleware] idbSet error:', err);
  }
}

async function idbGet<T>(key: string): Promise<T | null> {
  try {
    const db = await initDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(`persist_${key}`);
      req.onsuccess = () => {
        const result = req.result as { data?: T } | undefined;
        resolve(result?.data ?? null);
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export interface PersistConfig<T> {
  /** Unique key for this store's persisted data */
  key: string;
  /** Which parts of state to persist (whitelist) */
  partialize?: (state: T) => Partial<T>;
  /** Called after state is rehydrated from storage */
  onRehydrate?: (state: Partial<T>) => void;
}

/**
 * Creates a persistence helper for a Zustand store.
 * Usage:
 *   const persist = createPersistMiddleware<MyState>({ key: 'my-store' });
 *   // In store: persist.save(state) after mutations
 *   // In store init: persist.load().then(saved => set(saved))
 */
export function createPersistMiddleware<T extends object>(config: PersistConfig<T>) {
  const { key, partialize, onRehydrate } = config;

  return {
    /** Save current state to IndexedDB (non-blocking) */
    save(state: T): void {
      const toSave = partialize ? partialize(state) : state;
      idbSet(key, toSave).catch(() => {});
    },

    /** Load persisted state from IndexedDB */
    async load(): Promise<Partial<T> | null> {
      const saved = await idbGet<Partial<T>>(key);
      if (saved && onRehydrate) {
        onRehydrate(saved);
      }
      return saved;
    },

    /** Clear persisted state */
    async clear(): Promise<void> {
      await idbSet(key, null);
    },
  };
}
