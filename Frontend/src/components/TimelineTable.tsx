import { format } from '../utils/format';
import StatusBadge from './StatusBadge';
import type { VitalReading } from '../types';

interface TimelineTableProps {
  data: VitalReading[];
  loading?: boolean;
}

export default function TimelineTable({ data, loading }: TimelineTableProps) {
  if (loading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-14 bg-slate-100 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className="py-12 text-center text-slate-400 text-sm">
        No readings found for this time range.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-100">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-100">
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Timestamp</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Heart Rate</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">SpO2</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Temp</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Insight</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {data.map((row) => (
            <tr key={row.id} className="bg-white hover:bg-slate-50 transition-colors">
              <td className="py-3 px-4 text-slate-600 whitespace-nowrap font-medium">
                {format.datetime(row.timestamp)}
              </td>
              <td className="py-3 px-4">
                <span className="font-semibold text-slate-800">{row.heartRate}</span>
                <span className="text-slate-400 text-xs ml-1">bpm</span>
              </td>
              <td className="py-3 px-4">
                <span className="font-semibold text-slate-800">{row.spO2}</span>
                <span className="text-slate-400 text-xs ml-1">%</span>
              </td>
              <td className="py-3 px-4">
                <span className="font-semibold text-slate-800">{row.temperature}</span>
                <span className="text-slate-400 text-xs ml-1">°C</span>
              </td>
              <td className="py-3 px-4">
                <StatusBadge status={row.status} />
              </td>
              <td className="py-3 px-4 hidden lg:table-cell text-slate-500 text-xs max-w-xs truncate">
                {row.insight ?? '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
