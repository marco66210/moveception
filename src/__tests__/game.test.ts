import { describe, test, expect, beforeEach } from 'vitest';
import { useGameStore } from '../store/gameStore';
import { useLanguageStore } from '../store/languageStore';

describe('Game Store', () => {
  beforeEach(() => {
    const store = useGameStore.getState();
    store.resetGame();
  });

  test('initial state', () => {
    const store = useGameStore.getState();
    expect(store.phase).toBe('selection');
    expect(store.level).toBe(1);
    expect(store.maxLevel).toBe(15);
    expect(store.selectedBalls).toHaveLength(0);
    expect(store.correctBalls).toHaveLength(0);
    expect(store.wrongBalls).toHaveLength(0);
  });

  test('level configuration', () => {
    const store = useGameStore.getState();
    
    // Test level 1-5 (basic levels)
    expect(store.ballsToSelect).toBe(2);
    expect(store.spaceRotation).toBe(false);
    
    // Move to level 6
    store.incrementLevel();
    store.incrementLevel();
    store.incrementLevel();
    store.incrementLevel();
    store.incrementLevel();
    
    expect(store.level).toBe(6);
    expect(store.ballsToSelect).toBe(4);
    expect(store.spaceRotation).toBe(false);
    
    // Move to level 9 (space rotation starts)
    store.incrementLevel();
    store.incrementLevel();
    store.incrementLevel();
    
    expect(store.level).toBe(9);
    expect(store.spaceRotation).toBe(true);
    
    // Move to level 12 (5 balls)
    store.incrementLevel();
    store.incrementLevel();
    store.incrementLevel();
    
    expect(store.level).toBe(12);
    expect(store.ballsToSelect).toBe(5);
    expect(store.spaceRotation).toBe(true);
  });

  test('ball selection phase', () => {
    const store = useGameStore.getState();
    
    expect(store.phase).toBe('selection');
    store.selectBall(1);
    expect(store.selectedBalls).toContain(1);
    
    // Can't select same ball twice
    store.selectBall(1);
    expect(store.selectedBalls).toHaveLength(1);
    
    // Select remaining balls
    store.selectBall(2);
    expect(store.phase).toBe('tracking');
    expect(store.correctBalls).toEqual([1, 2]);
  });

  test('speed increases with levels', () => {
    const store = useGameStore.getState();
    const initialSpeed = store.ballSpeed;
    
    store.incrementLevel();
    expect(store.ballSpeed).toBeGreaterThan(initialSpeed);
  });

  test('game completion', () => {
    const store = useGameStore.getState();
    
    // Move to final level
    for (let i = 1; i < 15; i++) {
      store.incrementLevel();
    }
    
    expect(store.level).toBe(15);
    store.incrementLevel();
    expect(store.phase).toBe('completed');
  });
});

describe('Language Store', () => {
  test('language switching', () => {
    const store = useLanguageStore.getState();
    
    // Test English
    expect(store.language).toBe('en');
    expect(store.t('ready')).toBe('Ready?');
    
    // Switch to French
    store.setLanguage('fr');
    expect(store.language).toBe('fr');
    expect(store.t('ready')).toBe('Prêt ?');
  });

  test('translations with parameters', () => {
    const store = useLanguageStore.getState();
    
    const enResult = store.t('selectBalls', { n: 3 });
    expect(enResult).toBe('Select 3 balls');
    
    store.setLanguage('fr');
    const frResult = store.t('selectBalls', { n: 3 });
    expect(frResult).toBe('Sélectionnez 3 balles');
  });
});

describe('Game Mechanics', () => {
  test('tracking phase timing', () => {
    const store = useGameStore.getState();
    
    // Select balls to start tracking
    store.selectBall(1);
    store.selectBall(2);
    
    expect(store.phase).toBe('tracking');
    expect(store.trackingStartTime).toBeGreaterThan(0);
    
    // Fast-forward time
    vi.advanceTimersByTime(20000);
    expect(store.phase).toBe('guessing');
  });

  test('scoring system', () => {
    const store = useGameStore.getState();
    
    // Select initial balls
    store.selectBall(1);
    store.selectBall(2);
    
    // Move to guessing phase
    vi.advanceTimersByTime(20000);
    
    // Make correct and incorrect guesses
    store.guessBall(1); // correct
    store.guessBall(3); // wrong
    
    expect(store.stats.totalAttempts).toBe(2);
    expect(store.stats.correctAttempts).toBe(1);
    expect(store.stats.wrongAttempts).toBe(1);
  });
});