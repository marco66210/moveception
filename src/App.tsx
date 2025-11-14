import { Suspense } from 'react';
import { useAuthStore } from './store/authStore';
import AuthContainer from './components/auth/AuthContainer';
import Dashboard from './components/Dashboard';
import Game from './components/Game';
import { useGameStore } from './store/gameStore';

export default function App() {
  const { isAuthenticated } = useAuthStore();
  const { phase } = useGameStore();

  return (
    <div className="w-full h-screen bg-[#1a1a2e] relative">
      <Suspense fallback={null}>
        {isAuthenticated ? (
          <>
            {phase === 'selection' || phase === 'tracking' || phase === 'guessing' || phase === 'results' ? (
              <Game />
            ) : (
              <Dashboard />
            )}
          </>
        ) : (
          <AuthContainer />
        )}
      </Suspense>
    </div>
  );
}