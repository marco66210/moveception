import type { GameState, GameStats } from '../types/game';

export const calculateGameStats = (
  selectedBalls: number[],
  state: GameState
) => {
  const correctGuesses = selectedBalls.filter(ball => state.correctBalls.includes(ball)).length;
  const isLevelFailed = correctGuesses !== state.ballsToSelect;
  const newFailedAttempts = isLevelFailed ? state.failedAttempts + 1 : state.failedAttempts;

  const stats: GameStats = {
    totalAttempts: state.stats.totalAttempts + state.ballsToSelect,
    correctAttempts: state.stats.correctAttempts + correctGuesses,
    wrongAttempts: state.stats.wrongAttempts + (state.ballsToSelect - correctGuesses),
  };

  return {
    stats,
    failedAttempts: newFailedAttempts,
    phase: newFailedAttempts >= state.maxFailedAttempts ? 'completed' : 'results',
  };
};