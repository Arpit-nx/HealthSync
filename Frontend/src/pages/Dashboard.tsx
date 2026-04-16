import { useEffect, useState, useCallback } from 'react';
import { Heart, Droplets, Thermometer, RefreshCw, Lightbulb } from 'lucide-react';
import VitalsCard from '../components/VitalsCard';
import AlertBanner from '../components/AlertBanner';
import HealthGraph from '../components/HealthGraph';
import ExplainModal from '../components/ExplainModal';
import { fetchLatestVitals, fetchVitalsHistory } from '../api/vitals';
import { fetchInsightExplainLatest } from '../api/insights';
import { format } from '../utils/format';
import type { LatestVitals, HistoryPoint, InsightExplain } from '../types';

const REFRESH_INTERVAL = 5000;

export default function Dashboard() {
  const [vitals, setVitals] = useState<LatestVitals | null>(null);
  const [history, setHistory] = useState<HistoryPoint[]>([]);
  const [insight, setInsight] = useState<InsightExplain | null>(null);
  const [loading, setLoading] = useState(true);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [insightLoading, setInsightLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string>('');

  const loadVitals = useCallback(async () => {
    const [v, h] = await Promise.all([
      fetchLatestVitals(),
      fetchVitalsHistory(10),
    ]);
    setVitals(v);
    setHistory(h);
    setLastUpdated(new Date().toISOString());
    setLoading(false);
    setHistoryLoading(false);
  }, []);

  const handleExplain = async () => {
    setModalOpen(true);
    if (!insight) {
      setInsightLoading(true);
      const data = await fetchInsightExplainLatest();
      setInsight(data);
      setInsightLoading(false);
    }
  };

  useEffect(() => {
    loadVitals();
    const id = setInterval(loadVitals, REFRESH_INTERVAL);
    return () => clearInterval(id);
  }, [loadVitals]);

  const status = vitals?.status ?? 'normal';

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Live Monitoring</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {lastUpdated ? `Last updated ${format.time(lastUpdated)}` : 'Loading...'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            Auto-refresh ON
          </span>
          <button
            onClick={loadVitals}
            className="w-9 h-9 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 flex items-center justify-center transition-colors shadow-sm"
          >
            <RefreshCw className="w-4 h-4 text-slate-500" />
          </button>
        </div>
      </div>

      <AlertBanner status={status} />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <VitalsCard
          title="Heart Rate"
          value={vitals?.heartRate ?? 0}
          unit="bpm"
          icon={<Heart className="w-5 h-5" />}
          status={vitals ? (vitals.heartRate > 110 || vitals.heartRate < 50 ? 'critical' : vitals.heartRate > 100 || vitals.heartRate < 55 ? 'warning' : 'normal') : 'normal'}
          subtitle="beats per minute"
          loading={loading}
        />
        <VitalsCard
          title="SpO2"
          value={vitals?.spO2 ?? 0}
          unit="%"
          icon={<Droplets className="w-5 h-5" />}
          status={vitals ? (vitals.spO2 < 92 ? 'critical' : vitals.spO2 < 95 ? 'warning' : 'normal') : 'normal'}
          subtitle="oxygen saturation"
          loading={loading}
        />
        <VitalsCard
          title="Temperature"
          value={vitals?.temperature ?? 0}
          unit="°C"
          icon={<Thermometer className="w-5 h-5" />}
          status={vitals ? (vitals.temperature > 38.5 ? 'critical' : vitals.temperature > 37.5 ? 'warning' : 'normal') : 'normal'}
          subtitle="body temperature"
          loading={loading}
        />
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-bold text-slate-800">Live Vitals Chart</h3>
            <p className="text-xs text-slate-400 mt-0.5">Last 10 readings · Heart Rate & SpO2</p>
          </div>
          <button
            onClick={handleExplain}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all duration-150 shadow-sm hover:shadow-md"
          >
            <Lightbulb className="w-4 h-4" />
            Explain My Health
          </button>
        </div>
        <HealthGraph data={history} loading={historyLoading} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Status</p>
          <p className={`text-lg font-bold capitalize ${status === 'normal' ? 'text-emerald-600' : status === 'warning' ? 'text-amber-600' : 'text-red-600'}`}>
            {status}
          </p>
          <p className="text-xs text-slate-400 mt-0.5">Overall health state</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Readings</p>
          <p className="text-lg font-bold text-slate-800">{history.length}</p>
          <p className="text-xs text-slate-400 mt-0.5">In current session</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Refresh Rate</p>
          <p className="text-lg font-bold text-slate-800">5s</p>
          <p className="text-xs text-slate-400 mt-0.5">Live monitoring interval</p>
        </div>
      </div>

      <ExplainModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        data={insight}
        loading={insightLoading}
      />
    </div>
  );
}
