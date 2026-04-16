import type { VitalStatus } from '../types';

interface StatusBadgeProps {
  status: VitalStatus;
  className?: string;
}

const config: Record<VitalStatus, { label: string; className: string }> = {
  normal: { label: 'Normal', className: 'bg-emerald-100 text-emerald-700 border border-emerald-200' },
  warning: { label: 'Warning', className: 'bg-amber-100 text-amber-700 border border-amber-200' },
  critical: { label: 'Critical', className: 'bg-red-100 text-red-700 border border-red-200' },
};

export default function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const { label, className: base } = config[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${base} ${className}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${status === 'normal' ? 'bg-emerald-500' : status === 'warning' ? 'bg-amber-500' : 'bg-red-500'}`} />
      {label}
    </span>
  );
}
