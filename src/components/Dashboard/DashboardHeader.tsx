import { Brain, Settings, X } from 'lucide-react';

interface DashboardHeaderProps {
  username: string;
}

export default function DashboardHeader({ username }: DashboardHeaderProps) {
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Brain className="w-8 h-8 text-indigo-400" />
          <span className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 text-transparent bg-clip-text">
            moveception
          </span>
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
          <Settings className="w-5 h-5" />
        </button>
        <div className="px-6 py-2 rounded-lg bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/20">
          <span className="text-sm font-medium">Welcome, {username}</span>
        </div>
        <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}