import { useEffect, useState } from 'react';
import { Clock, Activity } from 'lucide-react';
import TimelineTable from '../components/TimelineTable';
import { fetchFullHistory } from '../api/vitals';
import { fetchAnalysisSummary } from '../api/analysis';
import type { VitalReading, AnalysisSummary } from '../types';

type FilterRange = '1h' | '24h';

export default function HealthTimeline() {
  const [data, setData] = useState<VitalReading[]>([]);
  const [summary, setSummary] = useState<AnalysisSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterRange>('24h');

  useEffect(() => {
    setLoading(true);
    const hours = filter === '1h' ? 1 : 24;
    Promise.all([fetchFullHistory(hours), fetchAnalysisSummary()]).then(([h, s]) => {
      setData(h);
      setSummary(s);
      setLoading(false);
    });
  }, [filter]);

  const normalCount = data.filter((r) => r.status === 'normal').length;
  const warningCount = data.filter((r) => r.status === 'warning').length;
  const criticalCount = data.filter((r) => r.status === 'critical').length;

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Health Timeline</h2>
          <p className="text-sm text-slate-500 mt-0.5">Historical vitals and readings</p>
        </div>
        <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
          {(['1h', '24h'] as FilterRange[]).map((range) => (
            <button
              key={range}
              onClick={() => setFilter(range)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-150 ${
                filter === range
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
              }`}
            >
              Last {range}
            </button>
          ))}
        </div>
      </div>

      {summary && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                <Activity className="w-4 h-4 text-blue-600" />
              </div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">{data.length}</p>
            <p className="text-xs text-slate-400 mt-0.5">Readings</p>
          </div>
          <div className="bg-white rounded-2xl border border-emerald-200 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full" />
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Normal</span>
            </div>
            <p className="text-2xl font-bold text-emerald-600">{normalCount}</p>
            <p className="text-xs text-slate-400 mt-0.5">{data.length ? Math.round((normalCount / data.length) * 100) : 0}% of readings</p>
          </div>
          <div className="bg-white rounded-2xl border border-amber-200 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 bg-amber-400 rounded-full" />
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Warning</span>
            </div>
            <p className="text-2xl font-bold text-amber-600">{warningCount}</p>
            <p className="text-xs text-slate-400 mt-0.5">{data.length ? Math.round((warningCount / data.length) * 100) : 0}% of readings</p>
          </div>
          <div className="bg-white rounded-2xl border border-red-200 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 bg-red-400 rounded-full" />
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Critical</span>
            </div>
            <p className="text-2xl font-bold text-red-600">{criticalCount}</p>
            <p className="text-xs text-slate-400 mt-0.5">{data.length ? Math.round((criticalCount / data.length) * 100) : 0}% of readings</p>
          </div>
        </div>
      )}

      {summary && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-slate-500" />
            <h3 className="font-bold text-slate-800">Trend Summary</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-xs text-slate-500 font-medium mb-1">Avg Heart Rate</p>
              <p className="text-xl font-bold text-slate-800">{summary.averageHeartRate} <span className="text-sm font-medium text-slate-400">bpm</span></p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-xs text-slate-500 font-medium mb-1">Avg SpO2</p>
              <p className="text-xl font-bold text-slate-800">{summary.averageSpO2} <span className="text-sm font-medium text-slate-400">%</span></p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-xs text-slate-500 font-medium mb-1">Avg Temperature</p>
              <p className="text-xl font-bold text-slate-800">{summary.averageTemperature} <span className="text-sm font-medium text-slate-400">°C</span></p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-800">Reading History</h3>
          <p className="text-xs text-slate-400 mt-0.5">{data.length} records · {filter === '1h' ? 'Last hour' : 'Last 24 hours'}</p>
        </div>
        <div className="p-4">
          <TimelineTable data={data} loading={loading} />
        </div>
      </div>
    </div>
  );
}
