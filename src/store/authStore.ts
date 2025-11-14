import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  username: string;
  highestLevel: number;
  stats: {
    gamesPlayed: number;
    averageScore: number;
    bestScore: number;
  };
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string) => void;
  logout: () => void;
  updateStats: (score: number) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (username) => set({
        user: {
          id: Date.now().toString(),
          username,
          highestLevel: 1,
          stats: {
            gamesPlayed: 0,
            averageScore: 0,
            bestScore: 0,
          },
        },
        isAuthenticated: true,
      }),
      logout: () => set({ user: null, isAuthenticated: false }),
      updateStats: (score) => set((state) => {
        if (!state.user) return state;
        
        const newGamesPlayed = state.user.stats.gamesPlayed + 1;
        const newAverageScore = (state.user.stats.averageScore * state.user.stats.gamesPlayed + score) / newGamesPlayed;
        const newBestScore = Math.max(state.user.stats.bestScore, score);
        
        return {
          user: {
            ...state.user,
            stats: {
              gamesPlayed: newGamesPlayed,
              averageScore: newAverageScore,
              bestScore: newBestScore,
            },
          },
        };
      }),
    }),
    {
      name: 'auth-storage',
    }
  )
);