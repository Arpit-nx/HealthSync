import { useEffect, useState } from 'react';
import { Brain, FileText, RefreshCw } from 'lucide-react';
import PredictionCard from '../components/PredictionCard';
import TrendCard from '../components/TrendCard';
import { fetchPrediction, fetchInsightExplainDetailed } from '../api/insights';
import { fetchTrends } from '../api/analysis';
import type { Prediction, TrendData, InsightExplain } from '../types';

export default function InsightsPrediction() {
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [trends, setTrends] = useState<TrendData[]>([]);
  const [explain, setExplain] = useState<InsightExplain | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async (showRefreshing = false) => {
    if (showRefreshing) setRefreshing(true);
    const [p, t, e] = await Promise.all([
      fetchPrediction(),
      fetchTrends(),
      fetchInsightExplainDetailed(),
    ]);
    setPrediction(p);
    setTrends(t);
    setExplain(e);
    setLoading(false);
    setRefreshing(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const riskLevelBg = prediction
    ? prediction.riskLevel === 'normal'
      ? 'from-emerald-600 to-teal-600'
      : prediction.riskLevel === 'warning'
      ? 'from-amber-500 to-orange-500'
      : 'from-red-600 to-rose-600'
    : 'from-blue-600 to-blue-700';

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Insights & Predictions</h2>
          <p className="text-sm text-slate-500 mt-0.5">AI-powered health analysis</p>
        </div>
        <button
          onClick={() => loadData(true)}
          disabled={refreshing}
          className="flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium px-4 py-2 rounded-xl transition-all shadow-sm"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          Refresh Analysis
        </button>
      </div>

      {!loading && prediction && (
        <div className={`bg-gradient-to-r ${riskLevelBg} rounded-2xl p-6 text-white`}>
          <div className="flex items-center gap-2 mb-2">
            <Brain className="w-5 h-5" />
            <span className="font-semibold text-sm uppercase tracking-wider opacity-80">AI Risk Assessment</span>
          </div>
          <p className="text-xl font-bold mb-1">
            {prediction.riskLevel === 'normal'
              ? 'Health Status: Optimal'
              : prediction.riskLevel === 'warning'
              ? 'Moderate Risk Detected'
              : 'High Risk — Action Required'}
          </p>
          <p className="text-sm opacity-80">Confidence: {prediction.confidence}% · Timeframe: {prediction.timeframe}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="font-bold text-slate-800 text-lg">Prediction</h3>
          <PredictionCard data={prediction} loading={loading} />
        </div>

        <div className="space-y-4">
          <h3 className="font-bold text-slate-800 text-lg">Trends</h3>
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-28 bg-slate-100 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {trends.map((t, i) => (
                <TrendCard key={i} data={t} />
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
            <FileText className="w-4 h-4 text-slate-600" />
          </div>
          <h3 className="font-bold text-slate-800">Detailed AI Explanation</h3>
        </div>

        {loading ? (
          <div className="space-y-3 animate-pulse">
            {[1, 2, 3].map((i) => (
              <div key={i} className={`h-4 bg-slate-200 rounded ${i === 3 ? 'w-2/3' : 'w-full'}`} />
            ))}
          </div>
        ) : explain ? (
          <div className="space-y-5">
            <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl">
              <Brain className="w-5 h-5 text-slate-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-slate-700 text-sm">Summary</p>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">{explain.summary}</p>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-700 mb-2">Detailed Analysis</p>
              <p className="text-sm text-slate-600 leading-relaxed">{explain.details}</p>
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-700 mb-3">Personalized Recommendations</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {explain.recommendations.map((rec, i) => (
                  <div key={i} className="flex items-start gap-2 p-3 bg-blue-50 border border-blue-100 rounded-xl text-sm text-blue-800">
                    <span className="w-5 h-5 rounded-full bg-blue-200 text-blue-800 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    {rec}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <p className="text-slate-400 text-sm">No explanation available.</p>
        )}
      </div>
    </div>
  );
}
