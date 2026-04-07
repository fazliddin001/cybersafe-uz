'use client';
import { create } from 'zustand';

export interface GlobalThreat {
  id: string;
  type: string;
  metadata: Record<string, string | number>;
  timestamp: number;
  hash?: string;
}

export interface ActivityFeedItem {
  id: string;
  text: string;
  city: string;
  timestamp: number;
}

interface GlobalDefenseState {
  networkNodes: number;
  threatsNeutralized: number;
  globalBlacklist: string[];
  userImpact: string;
  recentActivityFeed: ActivityFeedItem[];
  activeNodes: number;
  threatsNeutralizedToday: number;
  broadcastThreat: (type: string, metadata: Record<string, string | number>) => void;
  generateLegalReceipt: (threatData: GlobalThreat) => string;
  triggerSwarmEvent: () => void;
}

const CITIES = ['Toshkent', 'Samarqand', 'Andijon', 'Buxoro', "Farg\'ona", 'Namangan', 'Nukus', 'Qarshi'];

function randomPhone(): string {
  const prefixes = ['90', '91', '93', '94', '95', '97', '98', '99'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const num = Math.floor(Math.random() * 9000000 + 1000000);
  return `+998 ${prefix} ${String(num).slice(0, 3)} ${String(num).slice(3, 5)} ${String(num).slice(5, 7)}`;
}

function generateHash(): string {
  return Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join('').toUpperCase();
}

export const useGlobalDefenseStore = create<GlobalDefenseState>((set, get) => ({
  networkNodes: 247512,
  threatsNeutralized: 14032,
  globalBlacklist: [],
  userImpact: "Siz offlayn bo'lganingizda, tarmoq siz nomingizdan 4 ta yangi firibgar bot qo'ng'irog'ini aniqladi va yo'q qildi.",
  recentActivityFeed: [
    { id: '1', text: "Toshkentda aniqlangan +99890*** firibgari Samarqanddagi 42,000 foydalanuvchi uchun avtomatik bloklandi.", city: 'Toshkent', timestamp: Date.now() - 8000 },
    { id: '2', text: "Andijondan +99891*** raqami fosh qilindi va butun tarmoq uchun bloklandi.", city: 'Andijon', timestamp: Date.now() - 16000 },
    { id: '3', text: "Buxorodagi firibgar +99893*** raqami 18,500 foydalanuvchini himoya qildi.", city: 'Buxoro', timestamp: Date.now() - 24000 },
  ],
  activeNodes: 247512,
  threatsNeutralizedToday: 14032,

  broadcastThreat: (type, metadata) => {
    const hash = `CS-${generateHash()}`;
    const newThreat: GlobalThreat = {
      id: `threat-${Date.now()}`,
      type,
      metadata,
      timestamp: Date.now(),
      hash,
    };
    set((state) => ({
      threatsNeutralized: state.threatsNeutralized + 1,
      threatsNeutralizedToday: state.threatsNeutralizedToday + 1,
      globalBlacklist: [hash, ...state.globalBlacklist].slice(0, 50),
    }));
    return newThreat;
  },

  generateLegalReceipt: (threatData) => {
    const hash = `CS-LEGAL-${generateHash()}-${Date.now()}`;
    return hash;
  },

  triggerSwarmEvent: () => {
    const city = CITIES[Math.floor(Math.random() * CITIES.length)];
    const targetCity = CITIES[Math.floor(Math.random() * CITIES.length)];
    const phone = randomPhone();
    const maskedPhone = phone.slice(0, 10) + '***';
    const count = Math.floor(Math.random() * 40000 + 5000).toLocaleString('uz-UZ');
    const newItem: ActivityFeedItem = {
      id: `feed-${Date.now()}`,
      text: `${city}da aniqlangan ${maskedPhone} firibgari ${targetCity}dagi ${count} foydalanuvchi uchun avtomatik bloklandi.`,
      city,
      timestamp: Date.now(),
    };
    set((state) => ({
      threatsNeutralizedToday: state.threatsNeutralizedToday + 1,
      activeNodes: state.activeNodes + Math.floor(Math.random() * 20 - 5),
      recentActivityFeed: [newItem, ...state.recentActivityFeed].slice(0, 10),
    }));
  },
}));
