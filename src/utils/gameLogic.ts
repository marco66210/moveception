import type { GameState } from '../types/game';

export const handleBallSelection = (id: number, state: GameState) => {
  if (state.phase !== 'selection' || 
      state.selectedBalls.length >= state.ballsToSelect || 
      state.selectedBalls.includes(id)) {
    return null;
  }

  const newSelected = [...state.selectedBalls, id];
  
  if (newSelected.length === state.ballsToSelect) {
    return {
      selectedBalls: newSelected,
      correctBalls: newSelected,
    };
  }

  return {
    selectedBalls: newSelected,
  };
};