import { useEffect, useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { useLanguageStore } from '../store/languageStore';
import DashboardButton from './UI/DashboardButton';
import GameStats from './UI/GameStats';

export default function UI() {
  const { 
    phase, 
    selectedBalls, 
    correctBalls, 
    level, 
    maxLevel, 
    trackingStartTime, 
    stats, 
    trackingTime, 
    ballsToSelect,
    failedAttempts,
    maxFailedAttempts,
    setPhase,
    resetGame
  } = useGameStore();
  const { t } = useLanguageStore();
  const [timer, setTimer] = useState(trackingTime / 1000);

  useEffect(() => {
    let timeoutId: number;
    
    if (phase === 'tracking') {
      setTimer(trackingTime / 1000);
      
      const updateTimer = () => {
        const elapsed = Math.floor((Date.now() - trackingStartTime) / 1000);
        const remaining = Math.max(0, trackingTime / 1000 - elapsed);
        setTimer(remaining);
        
        if (remaining > 0) {
          timeoutId = window.setTimeout(updateTimer, 100);
        }
      };
      
      timeoutId = window.setTimeout(updateTimer, 100);
    }
    
    return () => {
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [phase, trackingStartTime, trackingTime]);

  const score = selectedBalls.filter(ball => correctBalls.includes(ball)).length;
  const accuracy = stats.totalAttempts > 0 
    ? Math.round((stats.correctAttempts / stats.totalAttempts) * 100)
    : 0;

  const handleViewDashboard = () => {
    setPhase('dashboard');
  };

  const handleNewGame = () => {
    resetGame();
    setPhase('selection');
  };

  return (
    <div className="absolute inset-x-0 top-4 flex flex-col items-center">
      <DashboardButton onClick={handleViewDashboard} />

      <div className="bg-white/10 backdrop-blur-md rounded-lg px-4 py-2 text-white text-center min-w-[200px]">
        {phase === 'selection' && (
          <div className="flex items-center justify-center space-x-4">
            <span className="text-sm">Level {level}/{maxLevel}</span>
            <span className="text-sm">Select {ballsToSelect} balls</span>
            <span className="text-sm">Attempts: {maxFailedAttempts - failedAttempts}</span>
          </div>
        )}
        
        {phase === 'tracking' && (
          <div className="flex items-center justify-center space-x-4">
            <span className="text-sm">
              {timer > (trackingTime / 1000) - 3 ? 'Memorize' : 'Track'}: {timer.toFixed(1)}s
            </span>
          </div>
        )}
        
        {phase === 'guessing' && (
          <div className="flex items-center justify-center space-x-4">
            <span className="text-sm">Find them: {selectedBalls.length}/{ballsToSelect}</span>
          </div>
        )}
        
        {phase === 'results' && (
          <div className="flex items-center justify-center space-x-4">
            <span className="text-sm">Score: {score}/{ballsToSelect}</span>
            <span className="text-sm">Attempts left: {maxFailedAttempts - failedAttempts}</span>
          </div>
        )}

        {(phase === 'completed' || phase === 'dashboard') && (
          <GameStats 
            stats={stats}
            accuracy={accuracy}
            onNewGame={handleNewGame}
          />
        )}
      </div>
    </div>
  );
}