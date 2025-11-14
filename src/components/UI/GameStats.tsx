interface GameStatsProps {
  stats: {
    totalAttempts: number;
    correctAttempts: number;
    wrongAttempts: number;
  };
  accuracy: number;
  onNewGame: () => void;
}

export default function GameStats({ stats, accuracy, onNewGame }: GameStatsProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold mb-2">Game Results</h2>
        <div className="text-sm space-y-1">
          <p>Total Attempts: {stats.totalAttempts}</p>
          <p>Correct: {stats.correctAttempts}</p>
          <p>Wrong: {stats.wrongAttempts}</p>
          <p>Accuracy: {accuracy}%</p>
        </div>
      </div>
      <button
        onClick={onNewGame}
        className="px-6 py-2 bg-red-500 hover:bg-red-600 rounded-lg text-white font-medium transition-colors"
      >
        Start New Game
      </button>
    </div>
  );
}