/**
 * CyberSafe-UZ — IndexedDB Primary Storage Layer
 * Database: 'CyberSafe-UZ-Demo' v1
 * All operations are non-blocking and async.
 * LOCAL-ONLY: Data persists on this device only. Backend-ready interface.
 */

const DB_NAME = 'CyberSafe-UZ-Demo';
const DB_VERSION = 1;

// ─── Types ────────────────────────────────────────────────────────────────────

export interface User {
  phone: string;
  name?: string;
  createdAt: number;
  lastLogin?: number;
  settings?: Record<string, unknown>;
}

export interface Threat {
  id?: string;
  phoneNumber: string;
  type: string;
  location?: string;
  status: 'active' | 'resolved';
  timestamp: number;
  metadata?: Record<string, unknown>;
}

export interface BlockedNumber {
  id?: string;
  phone: string;
  reason?: string;
  blockedAt: number;
}

export interface AnalysisRecord {
  id?: string;
  fileName: string;
  score: number;
  verdict: string;
  timestamp: number;
}

export interface Session {
  id: string;
  userId: string;
  device?: string;
  ip?: string;
  createdAt: number;
  lastActive: number;
  active: boolean;
}

export interface BankAccount {
  id?: string;
  userId: string;
  bankName: string;
  maskedNumber: string;
  frozen: boolean;
}

export interface AuditEntry {
  id?: string;
  action: string;
  userId?: string;
  metadata?: Record<string, unknown>;
  timestamp: number;
}

// ─── DB Init ──────────────────────────────────────────────────────────────────

let _db: IDBDatabase | null = null;

export async function initDB(): Promise<IDBDatabase> {
  if (_db) return _db;

  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;

      if (!db.objectStoreNames.contains('users')) {
        db.createObjectStore('users', { keyPath: 'phone' });
      }
      if (!db.objectStoreNames.contains('threats')) {
        const ts = db.createObjectStore('threats', { keyPath: 'id', autoIncrement: false });
        ts.createIndex('status', 'status', { unique: false });
        ts.createIndex('timestamp', 'timestamp', { unique: false });
      }
      if (!db.objectStoreNames.contains('blockedNumbers')) {
        db.createObjectStore('blockedNumbers', { keyPath: 'id', autoIncrement: false });
      }
      if (!db.objectStoreNames.contains('analysisHistory')) {
        db.createObjectStore('analysisHistory', { keyPath: 'id', autoIncrement: false });
      }
      if (!db.objectStoreNames.contains('sessions')) {
        db.createObjectStore('sessions', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('bankAccounts')) {
        db.createObjectStore('bankAccounts', { keyPath: 'id', autoIncrement: false });
      }
      if (!db.objectStoreNames.contains('auditLog')) {
        db.createObjectStore('auditLog', { keyPath: 'id', autoIncrement: false });
      }
    };

    request.onsuccess = (event) => {
      _db = (event.target as IDBOpenDBRequest).result;
      resolve(_db);
    };

    request.onerror = () => reject(request.error);
  });
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

async function getDB(): Promise<IDBDatabase> {
  return _db ?? initDB();
}

function txGet<T>(db: IDBDatabase, store: string, key: IDBValidKey): Promise<T | undefined> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, 'readonly');
    const req = tx.objectStore(store).get(key);
    req.onsuccess = () => resolve(req.result as T | undefined);
    req.onerror = () => reject(req.error);
  });
}

function txGetAll<T>(db: IDBDatabase, store: string): Promise<T[]> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, 'readonly');
    const req = tx.objectStore(store).getAll();
    req.onsuccess = () => resolve(req.result as T[]);
    req.onerror = () => reject(req.error);
  });
}

function txPut(db: IDBDatabase, store: string, value: unknown): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, 'readwrite');
    const req = tx.objectStore(store).put(value);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

// ─── Users ────────────────────────────────────────────────────────────────────

export async function setUser(user: User): Promise<void> {
  const db = await getDB();
  await txPut(db, 'users', user);
}

export async function getUser(phone: string): Promise<User | undefined> {
  const db = await getDB();
  return txGet<User>(db, 'users', phone);
}

// ─── Threats ──────────────────────────────────────────────────────────────────

export async function addThreat(threat: Threat): Promise<string> {
  const db = await getDB();
  const id = threat.id ?? generateId();
  await txPut(db, 'threats', { ...threat, id });
  return id;
}

export async function getAllThreats(limit?: number): Promise<Threat[]> {
  const db = await getDB();
  const all = await txGetAll<Threat>(db, 'threats');
  const sorted = all.sort((a, b) => b.timestamp - a.timestamp);
  return limit ? sorted.slice(0, limit) : sorted;
}

export async function getThreatStats(): Promise<{ today: number; week: number; total: number }> {
  const threats = await getAllThreats();
  const now = Date.now();
  const dayMs = 86_400_000;
  return {
    today: threats.filter((t) => now - t.timestamp < dayMs).length,
    week: threats.filter((t) => now - t.timestamp < dayMs * 7).length,
    total: threats.length,
  };
}

export async function updateThreatStatus(id: string, status: 'resolved' | 'active'): Promise<void> {
  const db = await getDB();
  const threat = await txGet<Threat>(db, 'threats', id);
  if (threat) await txPut(db, 'threats', { ...threat, status });
}

// ─── Blocked Numbers ──────────────────────────────────────────────────────────

export async function getBlockedNumbers(): Promise<BlockedNumber[]> {
  const db = await getDB();
  return txGetAll<BlockedNumber>(db, 'blockedNumbers');
}

export async function addBlockedNumber(block: BlockedNumber): Promise<void> {
  const db = await getDB();
  const id = block.id ?? generateId();
  await txPut(db, 'blockedNumbers', { ...block, id });
}

// ─── Analysis History ─────────────────────────────────────────────────────────

export async function getAnalysisHistory(): Promise<AnalysisRecord[]> {
  const db = await getDB();
  const all = await txGetAll<AnalysisRecord>(db, 'analysisHistory');
  return all.sort((a, b) => b.timestamp - a.timestamp);
}

export async function addAnalysisRecord(record: AnalysisRecord): Promise<void> {
  const db = await getDB();
  const id = record.id ?? generateId();
  await txPut(db, 'analysisHistory', { ...record, id });
}

// ─── Sessions ─────────────────────────────────────────────────────────────────

export async function getActiveSessions(): Promise<Session[]> {
  const db = await getDB();
  const all = await txGetAll<Session>(db, 'sessions');
  return all.filter((s) => s.active);
}

export async function createSession(session: Session): Promise<void> {
  const db = await getDB();
  await txPut(db, 'sessions', session);
}

export async function closeSession(sessionId: string): Promise<void> {
  const db = await getDB();
  const session = await txGet<Session>(db, 'sessions', sessionId);
  if (session) await txPut(db, 'sessions', { ...session, active: false });
}

// ─── Audit Log ────────────────────────────────────────────────────────────────

export async function addAuditEntry(entry: Omit<AuditEntry, 'id'>): Promise<void> {
  const db = await getDB();
  await txPut(db, 'auditLog', { ...entry, id: generateId() });
}

// ─── Data Management ──────────────────────────────────────────────────────────

export async function clearAllData(): Promise<void> {
  const db = await getDB();
  const stores = ['users', 'threats', 'blockedNumbers', 'analysisHistory', 'sessions', 'bankAccounts', 'auditLog'];
  await Promise.all(
    stores.map(
      (store) =>
        new Promise<void>((resolve, reject) => {
          const tx = db.transaction(store, 'readwrite');
          const req = tx.objectStore(store).clear();
          req.onsuccess = () => resolve();
          req.onerror = () => reject(req.error);
        })
    )
  );
}

export async function exportDataBackup(): Promise<Uint8Array> {
  const db = await getDB();
  const stores = ['users', 'threats', 'blockedNumbers', 'analysisHistory', 'sessions', 'auditLog'];
  const data: Record<string, unknown[]> = {};
  for (const store of stores) {
    data[store] = await txGetAll(db, store);
  }
  const json = JSON.stringify(data);
  return new TextEncoder().encode(json);
}

export async function importDataBackup(backup: Uint8Array): Promise<void> {
  const json = new TextDecoder().decode(backup);
  const data = JSON.parse(json) as Record<string, unknown[]>;
  const db = await getDB();
  for (const [store, records] of Object.entries(data)) {
    for (const record of records) {
      await txPut(db, store, record);
    }
  }
}
