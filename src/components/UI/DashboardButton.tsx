import { BarChart } from 'lucide-react';

interface DashboardButtonProps {
  onClick: () => void;
}

export default function DashboardButton({ onClick }: DashboardButtonProps) {
  return (
    <button
      onClick={onClick}
      className="fixed top-4 right-4 px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-lg text-white flex items-center space-x-2 transition-colors"
    >
      <BarChart className="w-5 h-5" />
      <span>Dashboard</span>
    </button>
  );
}