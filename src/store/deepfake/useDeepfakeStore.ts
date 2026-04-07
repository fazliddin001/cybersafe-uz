'use client';
import { create } from 'zustand';

export interface AnalysisResult {
  score: number;
  verdict: string;
  confidence: number;
}

export interface AnalysisHistoryItem {
  id: string;
  fileName: string;
  score: number;
  timestamp: number;
  verdict: string;
}

interface DeepfakeStore {
  isAnalyzing: boolean;
  analysisResult: AnalysisResult | null;
  recentAnalyses: AnalysisHistoryItem[];
  scanProgress: number;

  startAnalysis: (fileName: string) => void;
  clearResult: () => void;
  clearHistory: () => void;
}

export const useDeepfakeStore = create<DeepfakeStore>((set, get) => ({
  isAnalyzing: false,
  analysisResult: null,
  recentAnalyses: [],
  scanProgress: 0,

  startAnalysis: (fileName: string) => {
    set({ isAnalyzing: true, analysisResult: null, scanProgress: 0 });

    let progress = 0;
    const interval = setInterval(() => {
      progress += 3;
      set({ scanProgress: Math.min(progress, 100) });

      if (progress >= 100) {
        clearInterval(interval);

        const score = Math.floor(Math.random() * 55) + 44; // 44–99
        let verdict = '';
        let confidence = 0;

        if (score > 85) {
          verdict = "SUN'IY INTELLEKT ANIQLANDI";
          confidence = score;
        } else if (score < 50) {
          verdict = 'INSON OVOZI';
          confidence = 100 - score;
        } else {
          verdict = 'NOANIQ — QOʻLDA TEKSHIRING';
          confidence = 60;
        }

        const result: AnalysisResult = { score, verdict, confidence };
        const historyItem: AnalysisHistoryItem = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          fileName,
          score,
          verdict,
          timestamp: Date.now(),
        };

        set((state) => ({
          isAnalyzing: false,
          analysisResult: result,
          scanProgress: 100,
          recentAnalyses: [historyItem, ...state.recentAnalyses].slice(0, 10),
        }));
      }
    }, 90);
  },

  clearResult: () => set({ analysisResult: null, scanProgress: 0 }),
  clearHistory: () => set({ recentAnalyses: [] }),
}));
