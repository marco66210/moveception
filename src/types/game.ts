export type GamePhase = 'selection' | 'tracking' | 'guessing' | 'results' | 'completed' | 'ready' | 'dashboard';

export interface GameStats {
  totalAttempts: number;
  correctAttempts: number;
  wrongAttempts: number;
}

export interface GameState {
  phase: GamePhase;
  level: number;
  maxLevel: number;
  ballCount: number;
  ballsToSelect: number;
  ballSpeed: number;
  rotationSpeed: number;
  trackingTime: number;
  trackingStartTime: number;
  selectedBalls: number[];
  correctBalls: number[];
  wrongBalls: number[];
  amplitude: { x: number; y: number; z: number };
  spaceRotation: boolean;
  failedAttempts: number;
  maxFailedAttempts: number;
  stats: GameStats;
}