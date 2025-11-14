import { create } from 'zustand';
import { BASE_SPEED, BASE_ROTATION_SPEED, LEVEL_CONFIGS } from '../config/gameConfig';
import type { GameState, GamePhase } from '../types/game';
import { handleBallSelection } from '../utils/gameLogic';
import { calculateGameStats } from '../utils/statsCalculator';

export const useGameStore = create<GameState & {
  setPhase: (phase: GamePhase) => void;
  selectBall: (id: number) => void;
  startTracking: () => void;
  guessBall: (id: number) => void;
  resetGame: () => void;
  restartLevel: () => void;
  incrementLevel: () => void;
  resetFailedAttempts: () => void;
}>((set, get) => ({
  // Initial state
  phase: 'selection',
  level: 1,
  maxLevel: LEVEL_CONFIGS.length,
  ballCount: 8,
  ballsToSelect: LEVEL_CONFIGS[0].ballsToSelect,
  ballSpeed: BASE_SPEED,
  rotationSpeed: BASE_ROTATION_SPEED,
  trackingTime: LEVEL_CONFIGS[0].trackingTime,
  trackingStartTime: 0,
  selectedBalls: [],
  correctBalls: [],
  wrongBalls: [],
  amplitude: { x: 12, y: 6, z: 8 },
  spaceRotation: false,
  failedAttempts: 0,
  maxFailedAttempts: 3,
  stats: {
    totalAttempts: 0,
    correctAttempts: 0,
    wrongAttempts: 0,
  },

  // Actions
  setPhase: (phase) => set({ phase }),

  selectBall: (id) => {
    const state = get();
    const result = handleBallSelection(id, state);
    if (result) {
      set(result);
      if (result.correctBalls?.length === state.ballsToSelect) {
        setTimeout(() => get().startTracking(), 2000);
      }
    }
  },

  startTracking: () => {
    set({
      phase: 'tracking',
      selectedBalls: [],
      trackingStartTime: Date.now(),
    });
    
    setTimeout(() => {
      set({ phase: 'guessing', selectedBalls: [] });
    }, get().trackingTime);
  },

  guessBall: (id) => {
    const state = get();
    if (state.phase !== 'guessing' || state.selectedBalls.includes(id)) return;

    const newSelected = [...state.selectedBalls, id];
    const newWrong = state.correctBalls.includes(id) ? state.wrongBalls : [...state.wrongBalls, id];

    if (newSelected.length === state.ballsToSelect) {
      const { stats, failedAttempts, phase } = calculateGameStats(newSelected, state);
      set({
        selectedBalls: newSelected,
        wrongBalls: newWrong,
        stats,
        failedAttempts,
        phase,
      });

      // If failed but still have attempts, restart the level after a delay
      const correctGuesses = newSelected.filter(ball => state.correctBalls.includes(ball)).length;
      if (correctGuesses !== state.ballsToSelect && failedAttempts < state.maxFailedAttempts) {
        setTimeout(() => get().restartLevel(), 2000);
      }
    } else {
      set({
        selectedBalls: newSelected,
        wrongBalls: newWrong,
      });
    }
  },

  restartLevel: () => {
    const state = get();
    const config = LEVEL_CONFIGS[state.level - 1];
    
    set({
      phase: 'selection',
      selectedBalls: [],
      correctBalls: [],
      wrongBalls: [],
      ballSpeed: BASE_SPEED * config.speedMultiplier,
      rotationSpeed: BASE_ROTATION_SPEED * config.rotationMultiplier,
      trackingTime: config.trackingTime,
      ballsToSelect: config.ballsToSelect,
      spaceRotation: config.spaceRotation,
    });
  },

  resetGame: () => {
    const config = LEVEL_CONFIGS[0];
    set({
      phase: 'selection',
      level: 1,
      selectedBalls: [],
      correctBalls: [],
      wrongBalls: [],
      failedAttempts: 0,
      stats: {
        totalAttempts: 0,
        correctAttempts: 0,
        wrongAttempts: 0,
      },
      ballSpeed: BASE_SPEED * config.speedMultiplier,
      rotationSpeed: BASE_ROTATION_SPEED * config.rotationMultiplier,
      trackingTime: config.trackingTime,
      ballsToSelect: config.ballsToSelect,
      spaceRotation: config.spaceRotation,
    });
  },

  incrementLevel: () => {
    const state = get();
    if (state.level >= state.maxLevel) {
      set({ phase: 'completed' });
      return;
    }

    const newLevel = state.level + 1;
    const config = LEVEL_CONFIGS[newLevel - 1];
    
    if (!config) {
      set({ phase: 'completed' });
      return;
    }

    set({
      level: newLevel,
      phase: 'selection',
      ballSpeed: BASE_SPEED * config.speedMultiplier,
      rotationSpeed: BASE_ROTATION_SPEED * config.rotationMultiplier,
      trackingTime: config.trackingTime,
      ballsToSelect: config.ballsToSelect,
      spaceRotation: config.spaceRotation,
      selectedBalls: [],
      correctBalls: [],
      wrongBalls: [],
    });
  },

  resetFailedAttempts: () => set({ failedAttempts: 0 }),
}));