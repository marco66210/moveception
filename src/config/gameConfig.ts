export const BASE_SPEED = 0.35;
export const BASE_ROTATION_SPEED = 0.011;
export const SPEED_INCREASE_PER_LEVEL = 0.05;

export interface LevelConfig {
  ballsToSelect: number;
  trackingTime: number;
  speedMultiplier: number;
  rotationMultiplier: number;
  spaceRotation: boolean;
}

export const LEVEL_CONFIGS: LevelConfig[] = [
  { ballsToSelect: 2, trackingTime: 12000, speedMultiplier: 1.0, rotationMultiplier: 1.0, spaceRotation: false },
  { ballsToSelect: 2, trackingTime: 12000, speedMultiplier: 1.05, rotationMultiplier: 1.05, spaceRotation: false },
  { ballsToSelect: 3, trackingTime: 12000, speedMultiplier: 1.10, rotationMultiplier: 1.10, spaceRotation: false },
  { ballsToSelect: 3, trackingTime: 12000, speedMultiplier: 1.15, rotationMultiplier: 1.15, spaceRotation: false },
  { ballsToSelect: 4, trackingTime: 12000, speedMultiplier: 1.20, rotationMultiplier: 1.20, spaceRotation: false },
  { ballsToSelect: 4, trackingTime: 12000, speedMultiplier: 1.25, rotationMultiplier: 1.25, spaceRotation: false },
  { ballsToSelect: 4, trackingTime: 12000, speedMultiplier: 1.30, rotationMultiplier: 1.30, spaceRotation: false },
  { ballsToSelect: 4, trackingTime: 12000, speedMultiplier: 1.35, rotationMultiplier: 1.35, spaceRotation: false },
  { ballsToSelect: 4, trackingTime: 12000, speedMultiplier: 1.20, rotationMultiplier: 1.20, spaceRotation: true },
  { ballsToSelect: 4, trackingTime: 12000, speedMultiplier: 1.25, rotationMultiplier: 1.25, spaceRotation: true },
  { ballsToSelect: 4, trackingTime: 20000, speedMultiplier: 1.30, rotationMultiplier: 1.30, spaceRotation: true },
  { ballsToSelect: 5, trackingTime: 20000, speedMultiplier: 1.20, rotationMultiplier: 1.20, spaceRotation: true },
  { ballsToSelect: 5, trackingTime: 20000, speedMultiplier: 1.25, rotationMultiplier: 1.25, spaceRotation: true },
  { ballsToSelect: 5, trackingTime: 20000, speedMultiplier: 1.30, rotationMultiplier: 1.30, spaceRotation: true },
  { ballsToSelect: 5, trackingTime: 20000, speedMultiplier: 1.35, rotationMultiplier: 1.35, spaceRotation: true }
];