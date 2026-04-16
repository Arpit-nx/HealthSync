import { X, AlertTriangle, CheckCircle, XCircle, Lightbulb } from 'lucide-react';
import type { InsightExplain } from '../types';

interface ExplainModalProps {
  open: boolean;
  onClose: () => void;
  data: InsightExplain | null;
  loading?: boolean;
}

export default function ExplainModal({ open, onClose, data, loading }: ExplainModalProps) {
  if (!open) return null;

  const riskIcon =
    data?.riskLevel === 'normal' ? CheckCircle :
    data?.riskLevel === 'warning' ? AlertTriangle : XCircle;

  const riskColor =
    data?.riskLevel === 'normal' ? 'text-emerald-600' :
    data?.riskLevel === 'warning' ? 'text-amber-600' : 'text-red-600';

  const riskBg =
    data?.riskLevel === 'normal' ? 'bg-emerald-50 border-emerald-200' :
    data?.riskLevel === 'warning' ? 'bg-amber-50 border-amber-200' : 'bg-red-50 border-red-200';

  const RiskIcon = riskIcon;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-lg font-bold text-slate-800">Health Insight</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {loading ? (
            <div className="space-y-3 animate-pulse">
              <div className="h-4 bg-slate-200 rounded w-3/4" />
              <div className="h-4 bg-slate-200 rounded w-full" />
              <div className="h-4 bg-slate-200 rounded w-5/6" />
            </div>
          ) : data ? (
            <>
              <div className={`flex items-start gap-3 p-4 rounded-xl border ${riskBg}`}>
                <RiskIcon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${riskColor}`} />
                <div>
                  <p className={`font-semibold text-sm ${riskColor}`}>
                    {data.riskLevel === 'normal' ? 'All Clear' : data.riskLevel === 'warning' ? 'Attention Required' : 'Critical Alert'}
                  </p>
                  <p className="text-sm text-slate-600 mt-1">{data.summary}</p>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-700 mb-2">Detailed Analysis</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{data.details}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-700 mb-3">Recommendations</h3>
                <ul className="space-y-2">
                  {data.recommendations.map((rec, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                      <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ) : (
            <p className="text-slate-400 text-sm text-center py-8">No insight data available.</p>
          )}
        </div>

        <div className="px-6 pb-6">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-sm font-semibold transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
