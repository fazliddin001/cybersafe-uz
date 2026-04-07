import { create } from 'zustand';

export interface SwarmThreat {
  id: string;
  phoneNumber: string;
  location: string;
  timestamp: number;
  neutralized: boolean;
}

interface SwarmState {
  globalThreats: SwarmThreat[];
  protectedCitizens: number;
  activeNodes: number;
  broadcastThreat: (phoneNumber: string, location: string) => void;
}

export const useSwarmStore = create<SwarmState>((set) => ({
  globalThreats: [
    { id: '1', phoneNumber: '+998 90 123 45 67', location: 'Toshkent', timestamp: Date.now() - 5000, neutralized: true },
    { id: '2', phoneNumber: '+998 71 234 56 78', location: 'Samarqand', timestamp: Date.now() - 12000, neutralized: true },
    { id: '3', phoneNumber: '+998 93 345 67 89', location: 'Buxoro', timestamp: Date.now() - 20000, neutralized: true },
  ],
  protectedCitizens: 2450120,
  activeNodes: 18743,

  broadcastThreat: (phoneNumber: string, location: string) => {
    const newThreat: SwarmThreat = {
      id: `threat-${Date.now()}`,
      phoneNumber,
      location,
      timestamp: Date.now(),
      neutralized: false,
    };

    set((state) => ({
      globalThreats: [newThreat, ...state.globalThreats].slice(0, 20),
      protectedCitizens: state.protectedCitizens + Math.floor(Math.random() * 300 + 100),
      activeNodes: state.activeNodes + Math.floor(Math.random() * 10 - 3),
    }));

    // Simulate network neutralization after 1.5s
    setTimeout(() => {
      set((state) => ({
        globalThreats: state.globalThreats.map((t) =>
          t.id === newThreat.id ? { ...t, neutralized: true } : t
        ),
      }));
    }, 1500);
  },
}));
