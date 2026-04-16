import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { HistoryPoint } from '../types';

interface HealthGraphProps {
  data: HistoryPoint[];
  loading?: boolean;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ color: string; name: string; value: number }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-lg px-4 py-3 text-sm">
      <p className="text-slate-500 font-medium mb-2">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="font-semibold" style={{ color: p.color }}>
          {p.name}: {p.value}
          {p.name === 'Heart Rate' ? ' bpm' : '%'}
        </p>
      ))}
    </div>
  );
}

export default function HealthGraph({ data, loading = false }: HealthGraphProps) {
  if (loading) {
    return (
      <div className="h-72 bg-slate-50 rounded-2xl animate-pulse flex items-center justify-center">
        <span className="text-slate-300 text-sm">Loading chart...</span>
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className="h-72 bg-slate-50 rounded-2xl flex items-center justify-center">
        <span className="text-slate-400 text-sm">No data available</span>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data} margin={{ top: 8, right: 16, left: -16, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis
          dataKey="time"
          tick={{ fill: '#94a3b8', fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          interval="preserveStartEnd"
        />
        <YAxis
          tick={{ fill: '#94a3b8', fontSize: 11 }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          wrapperStyle={{ fontSize: '13px', paddingTop: '16px' }}
          iconType="circle"
          iconSize={8}
        />
        <Line
          type="monotone"
          dataKey="heartRate"
          name="Heart Rate"
          stroke="#ef4444"
          strokeWidth={2.5}
          dot={false}
          activeDot={{ r: 5, fill: '#ef4444' }}
        />
        <Line
          type="monotone"
          dataKey="spO2"
          name="SpO2"
          stroke="#3b82f6"
          strokeWidth={2.5}
          dot={false}
          activeDot={{ r: 5, fill: '#3b82f6' }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
