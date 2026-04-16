import { AlertTriangle, CheckCircle, XCircle, X } from 'lucide-react';
import { useState } from 'react';
import type { VitalStatus } from '../types';

interface AlertBannerProps {
  status: VitalStatus;
  message?: string;
}

const config: Record<
  VitalStatus,
  {
    bg: string;
    border: string;
    text: string;
    icon: typeof AlertTriangle;
    iconColor: string;
    defaultMsg: string;
  }
> = {
  normal: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-800',
    icon: CheckCircle,
    iconColor: 'text-emerald-500',
    defaultMsg: 'All vitals are within normal range. You\'re doing great!',
  },
  warning: {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-800',
    icon: AlertTriangle,
    iconColor: 'text-amber-500',
    defaultMsg: 'One or more vitals require attention. Monitor closely.',
  },
  critical: {
    bg: 'bg-red-50',
    border: 'border-red-300',
    text: 'text-red-800',
    icon: XCircle,
    iconColor: 'text-red-500',
    defaultMsg: 'Critical readings detected. Immediate attention required.',
  },
};

export default function AlertBanner({ status, message }: AlertBannerProps) {
  const [dismissed, setDismissed] = useState(false);
  const { bg, border, text, icon: Icon, iconColor, defaultMsg } = config[status];

  if (dismissed && status === 'normal') return null;

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${bg} ${border} transition-all duration-300`}
    >
      <Icon className={`w-5 h-5 flex-shrink-0 ${iconColor}`} />
      <p className={`text-sm font-medium flex-1 ${text}`}>{message ?? defaultMsg}</p>
      {status === 'normal' && (
        <button
          onClick={() => setDismissed(true)}
          className="text-emerald-400 hover:text-emerald-600 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      )}
      {status !== 'normal' && (
        <span
          className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
            status === 'critical'
              ? 'bg-red-100 text-red-700'
              : 'bg-amber-100 text-amber-700'
          }`}
        >
          {status}
        </span>
      )}
    </div>
  );
}
