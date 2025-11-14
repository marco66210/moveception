import { useEffect, useState } from 'react';
import { Trophy, Medal, Award, PlayCircle } from 'lucide-react';
import { getLeaderboard } from '../../services/gameState';
import { useGameStore } from '../../store/gameStore';

interface LeaderboardEntry {
  id: string;
  username: string;
  highestLevel: number;
  stats: {
    accuracy: number;
  };
}

export default function Leaderboard() {
  const [leaders, setLeaders] = useState<LeaderboardEntry[]>([]);
  const { resetGame, setPhase } = useGameStore();

  useEffect(() => {
    const fetchLeaderboard = async () => {
      const data = await getLeaderboard(5);
      setLeaders(data);
    };
    fetchLeaderboard();
  }, []);

  const handleStartGame = () => {
    resetGame();
    setPhase('selection');
  };

  const getRankIcon = (position: number) => {
    switch (position) {
      case 0:
        return <Trophy className="w-5 h-5 text-yellow-400" />;
      case 1:
        return <Medal className="w-5 h-5 text-gray-300" />;
      case 2:
        return <Award className="w-5 h-5 text-amber-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white/5 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Global Rankings</h3>
        <button 
          onClick={handleStartGame}
          className="px-6 py-2.5 bg-gradient-to-r from-red-500 to-rose-600 rounded-lg font-medium text-white shadow-lg shadow-red-500/30 hover:shadow-red-500/50 hover:from-red-600 hover:to-rose-700 transition-all duration-300 flex items-center space-x-2 group"
        >
          <PlayCircle className="w-5 h-5 group-hover:animate-pulse" />
          <span>Start Game</span>
        </button>
      </div>
      <div className="space-y-4">
        {leaders.map((player, index) => (
          <div
            key={player.id}
            className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
          >
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 flex items-center justify-center">
                {getRankIcon(index)}
              </div>
              <div>
                <span className="font-medium text-white">{player.username}</span>
                <div className="flex items-center space-x-2 text-sm">
                  <span className="text-indigo-400">Level {player.highestLevel}</span>
                  <span className="text-gray-500">•</span>
                  <span className="text-green-400">{player.stats.accuracy}% Accuracy</span>
                </div>
              </div>
            </div>
            <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              #{index + 1}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}