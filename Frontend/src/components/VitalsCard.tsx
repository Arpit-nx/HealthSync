import type { ReactNode } from 'react';
import type { VitalStatus } from '../types';

interface VitalsCardProps {
  title: string;
  value: number | string;
  unit: string;
  icon: ReactNode;
  status: VitalStatus;
  subtitle?: string;
  loading?: boolean;
}

const statusBorder: Record<VitalStatus, string> = {
  normal: 'border-emerald-200',
  warning: 'border-amber-300',
  critical: 'border-red-400',
};

const statusGlow: Record<VitalStatus, string> = {
  normal: '',
  warning: 'shadow-amber-100',
  critical: 'shadow-red-100',
};

const statusValueColor: Record<VitalStatus, string> = {
  normal: 'text-slate-800',
  warning: 'text-amber-600',
  critical: 'text-red-600',
};

const statusIconBg: Record<VitalStatus, string> = {
  normal: 'bg-emerald-50 text-emerald-600',
  warning: 'bg-amber-50 text-amber-600',
  critical: 'bg-red-50 text-red-600',
};

const statusPulse: Record<VitalStatus, string> = {
  normal: 'bg-emerald-400',
  warning: 'bg-amber-400',
  critical: 'bg-red-500',
};

export default function VitalsCard({
  title,
  value,
  unit,
  icon,
  status,
  subtitle,
  loading = false,
}: VitalsCardProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 animate-pulse">
        <div className="flex items-center justify-between mb-4">
          <div className="h-4 bg-slate-200 rounded w-24" />
          <div className="w-10 h-10 bg-slate-200 rounded-xl" />
        </div>
        <div className="h-9 bg-slate-200 rounded w-32 mb-2" />
        <div className="h-3 bg-slate-100 rounded w-20" />
      </div>
    );
  }

  return (
    <div
      className={`bg-white rounded-2xl border-2 ${statusBorder[status]} shadow-md ${statusGlow[status]} p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5`}
    >
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{title}</p>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${statusIconBg[status]}`}>
          {icon}
        </div>
      </div>

      <div className="flex items-end gap-2 mb-2">
        <span className={`text-4xl font-bold tabular-nums ${statusValueColor[status]}`}>
          {value}
        </span>
        <span className="text-slate-400 text-lg font-medium pb-1">{unit}</span>
      </div>

      <div className="flex items-center gap-2">
        <span className={`inline-flex items-center gap-1.5 relative`}>
          <span className={`w-2 h-2 rounded-full ${statusPulse[status]} animate-pulse`} />
          <span
            className={`text-xs font-semibold ${
              status === 'normal'
                ? 'text-emerald-600'
                : status === 'warning'
                ? 'text-amber-600'
                : 'text-red-600'
            }`}
          >
            {status === 'normal' ? 'Normal' : status === 'warning' ? 'Warning' : 'Critical'}
          </span>
        </span>
        {subtitle && <span className="text-xs text-slate-400">· {subtitle}</span>}
      </div>
    </div>
  );
}
