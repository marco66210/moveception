import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  title: string;
  value: string | number;
  color: string;
}

export default function StatCard({ icon: Icon, title, value, color }: StatCardProps) {
  return (
    <div className="bg-white/5 rounded-xl p-6">
      <div className="flex items-center space-x-3 mb-2">
        <Icon className={`w-5 h-5 ${color}`} />
        <span className="text-sm text-gray-400">{title}</span>
      </div>
      <div className="text-3xl font-bold">{value}</div>
    </div>
  );
}