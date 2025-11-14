import { Target, Award, Clock, PlayCircle } from 'lucide-react';
import { useGameProgress } from '../hooks/useGameProgress';
import { useAuthStore } from '../store/authStore';
import { useGameStore } from '../store/gameStore';
import StatCard from './Dashboard/StatCard';
import PerformanceChart from './Dashboard/PerformanceChart';
import Leaderboard from './Dashboard/Leaderboard';
import DashboardHeader from './Dashboard/DashboardHeader';

export default function Dashboard() {
  const { progress } = useGameProgress();
  const { user } = useAuthStore();
  const { setPhase, resetGame } = useGameStore();

  const accuracy = progress?.stats.totalAttempts 
    ? Math.round((progress.stats.correctAttempts / progress.stats.totalAttempts) * 100)
    : 0;

  const handleStartGame = () => {
    resetGame();
    setPhase('selection');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1f2e] to-[#0d1117] text-white p-6">
      <DashboardHeader username={user?.username || ''} />

      <div className="flex justify-center mb-8">
        <button 
          onClick={handleStartGame}
          className="px-8 py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 rounded-lg text-white font-medium shadow-lg shadow-red-500/30 hover:shadow-red-500/50 transition-all duration-300 flex items-center space-x-3 transform hover:scale-105"
        >
          <PlayCircle className="w-6 h-6" />
          <span className="text-lg">Play Game</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-3 gap-4">
            <StatCard
              icon={Target}
              title="Accuracy Score"
              value={`${accuracy}%`}
              color="text-purple-400"
            />
            <StatCard
              icon={Award}
              title="Current Level"
              value={progress?.level || 1}
              color="text-yellow-400"
            />
            <StatCard
              icon={Clock}
              title="Response Time"
              value="1.76s"
              color="text-green-400"
            />
          </div>
          <PerformanceChart />
        </div>
        <div>
          <Leaderboard />
        </div>
      </div>
    </div>
  );
}