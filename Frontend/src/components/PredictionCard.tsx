import { Brain, Clock, BarChart2 } from 'lucide-react';
import type { Prediction } from '../types';

interface PredictionCardProps {
  data: Prediction | null;
  loading?: boolean;
}

const riskStyles = {
  normal: {
    bg: 'from-emerald-50 to-teal-50',
    border: 'border-emerald-200',
    badge: 'bg-emerald-100 text-emerald-700',
    barFill: 'bg-emerald-500',
    icon: 'text-emerald-600',
    label: 'Low Risk',
  },
  warning: {
    bg: 'from-amber-50 to-orange-50',
    border: 'border-amber-200',
    badge: 'bg-amber-100 text-amber-700',
    barFill: 'bg-amber-500',
    icon: 'text-amber-600',
    label: 'Moderate Risk',
  },
  critical: {
    bg: 'from-red-50 to-rose-50',
    border: 'border-red-200',
    badge: 'bg-red-100 text-red-700',
    barFill: 'bg-red-500',
    icon: 'text-red-600',
    label: 'High Risk',
  },
};

export default function PredictionCard({ data, loading }: PredictionCardProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 animate-pulse">
        <div className="h-5 bg-slate-200 rounded w-40 mb-4" />
        <div className="h-3 bg-slate-100 rounded w-full mb-2" />
        <div className="h-3 bg-slate-100 rounded w-5/6" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex items-center justify-center text-slate-400 text-sm">
        No prediction data available.
      </div>
    );
  }

  const styles = riskStyles[data.riskLevel];

  return (
    <div className={`bg-gradient-to-br ${styles.bg} rounded-2xl border ${styles.border} shadow-sm p-6`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Brain className={`w-5 h-5 ${styles.icon}`} />
          <h3 className="font-bold text-slate-800">AI Prediction</h3>
        </div>
        <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${styles.badge}`}>
          {styles.label}
        </span>
      </div>

      <p className="text-sm text-slate-700 leading-relaxed mb-5">{data.message}</p>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-white/70 rounded-xl p-3">
          <div className="flex items-center gap-1.5 mb-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-medium text-slate-500">Timeframe</span>
          </div>
          <p className="text-sm font-semibold text-slate-700">{data.timeframe}</p>
        </div>
        <div className="bg-white/70 rounded-xl p-3">
          <div className="flex items-center gap-1.5 mb-1">
            <BarChart2 className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-medium text-slate-500">Confidence</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-slate-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${styles.barFill} transition-all duration-700`}
                style={{ width: `${data.confidence}%` }}
              />
            </div>
            <span className="text-sm font-bold text-slate-700">{data.confidence}%</span>
          </div>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Risk Factors</p>
        <ul className="space-y-1.5">
          {data.factors.map((f, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
              <span className={`w-1.5 h-1.5 rounded-full mt-1 flex-shrink-0 ${styles.barFill}`} />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
