import { useState, useEffect } from 'react';
import { useAuth } from './useAuth';
import * as gameStateService from '../services/gameState';
import type { GameProgress } from '../services/gameState';

export const useGameProgress = () => {
  const { user } = useAuth();
  const [progress, setProgress] = useState<GameProgress | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const loadProgress = async () => {
      if (!user) {
        setProgress(null);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const userProgress = await gameStateService.getGameProgress(user.uid);
        setProgress(userProgress);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    loadProgress();
  }, [user]);

  const saveProgress = async (newProgress: Partial<GameProgress>) => {
    if (!user) return;

    try {
      setError(null);
      const updatedProgress = {
        ...progress,
        ...newProgress,
        userId: user.uid,
      } as GameProgress;
      
      await gameStateService.saveGameProgress(updatedProgress);
      setProgress(updatedProgress);
    } catch (err) {
      setError(err as Error);
      throw err;
    }
  };

  const updateStats = async (stats: Partial<GameProgress['stats']>) => {
    if (!user) return;

    try {
      setError(null);
      await gameStateService.updateGameStats(user.uid, stats);
      if (progress) {
        setProgress({
          ...progress,
          stats: { ...progress.stats, ...stats }
        });
      }
    } catch (err) {
      setError(err as Error);
      throw err;
    }
  };

  return {
    progress,
    loading,
    error,
    saveProgress,
    updateStats
  };
};