import { Target, Award, Clock } from 'lucide-react';
import { useGameProgress } from '../../hooks/useGameProgress';
import { useAuthStore } from '../../store/authStore';
import StatCard from './StatCard';
import PerformanceChart from './PerformanceChart';
import Leaderboard from './Leaderboard';
import DashboardHeader from './DashboardHeader';

export default function Dashboard() {
  const { progress } = useGameProgress();
  const { user } = useAuthStore();

  const accuracy = progress?.stats.totalAttempts 
    ? Math.round((progress.stats.correctAttempts / progress.stats.totalAttempts) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1f2e] to-[#0d1117] text-white p-6">
      <DashboardHeader username={user?.username || ''} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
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