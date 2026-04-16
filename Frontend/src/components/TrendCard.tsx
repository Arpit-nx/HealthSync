import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import type { TrendData } from '../types';

interface TrendCardProps {
  data: TrendData;
}

const statusColors = {
  normal: { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', icon: 'text-emerald-600' },
  warning: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', icon: 'text-amber-600' },
  critical: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', icon: 'text-red-600' },
};

export default function TrendCard({ data }: TrendCardProps) {
  const colors = statusColors[data.status];

  const DirectionIcon =
    data.direction === 'increasing' ? TrendingUp :
    data.direction === 'decreasing' ? TrendingDown : Minus;

  const directionLabel =
    data.direction === 'increasing' ? 'Increasing' :
    data.direction === 'decreasing' ? 'Decreasing' : 'Stable';

  return (
    <div className={`bg-white rounded-2xl border ${colors.border} shadow-sm p-5 hover:shadow-md transition-all duration-200`}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-semibold text-slate-700">{data.metric}</span>
        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${colors.bg} ${colors.text}`}>
          <DirectionIcon className={`w-3.5 h-3.5 ${colors.icon}`} />
          {directionLabel}
        </div>
      </div>

      <div className="flex items-baseline gap-1 mb-2">
        <span className={`text-2xl font-bold tabular-nums ${colors.text}`}>
          {data.direction === 'stable' ? '~' : data.direction === 'increasing' ? '+' : '-'}{data.change}
        </span>
        <span className="text-sm text-slate-400">{data.unit}</span>
      </div>

      <p className="text-xs text-slate-500 leading-relaxed">{data.description}</p>
    </div>
  );
}
