import type {
  LatestVitals,
  VitalReading,
  HistoryPoint,
  InsightExplain,
  Prediction,
  TrendData,
  AnalysisSummary,
  UserProfile,
} from '../types';

function randomBetween(min: number, max: number, decimals = 0): number {
  const val = Math.random() * (max - min) + min;
  return parseFloat(val.toFixed(decimals));
}

function getStatus(hr: number, spO2: number): 'normal' | 'warning' | 'critical' {
  if (hr > 110 || hr < 50 || spO2 < 92) return 'critical';
  if (hr > 100 || hr < 55 || spO2 < 95) return 'warning';
  return 'normal';
}

export function generateLatestVitals(): LatestVitals {
  const hr = randomBetween(62, 105);
  const spO2 = randomBetween(93, 99, 1);
  const temp = randomBetween(36.2, 37.8, 1);
  return {
    heartRate: hr,
    spO2,
    temperature: temp,
    status: getStatus(hr, spO2),
    timestamp: new Date().toISOString(),
  };
}

export function generateHistoryPoints(limit = 10): HistoryPoint[] {
  const now = Date.now();
  return Array.from({ length: limit }, (_, i) => {
    const ts = new Date(now - (limit - 1 - i) * 5000);
    return {
      time: ts.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      heartRate: randomBetween(60, 108),
      spO2: randomBetween(93, 99, 1),
      timestamp: ts.toISOString(),
    };
  });
}

export function generateVitalHistory(hours = 24): VitalReading[] {
  const now = Date.now();
  const count = hours === 1 ? 12 : 48;
  const interval = (hours * 3600000) / count;
  return Array.from({ length: count }, (_, i) => {
    const ts = new Date(now - (count - 1 - i) * interval);
    const hr = randomBetween(58, 112);
    const spO2 = randomBetween(91, 99, 1);
    const temp = randomBetween(36.0, 38.2, 1);
    const status = getStatus(hr, spO2);
    const insights = [
      'Vitals within normal range.',
      'Slightly elevated heart rate. Consider resting.',
      'SpO2 below optimal threshold. Monitor closely.',
      'Heart rate spike detected. Check recent activity.',
      'All readings stable.',
    ];
    return {
      id: `reading-${i}`,
      timestamp: ts.toISOString(),
      heartRate: hr,
      spO2,
      temperature: temp,
      status,
      insight: insights[Math.floor(Math.random() * insights.length)],
    };
  });
}

export function generateInsightExplain(): InsightExplain {
  return {
    summary: 'Your current vitals indicate a mild elevated heart rate with stable oxygen saturation.',
    details:
      'Heart rate at 98 bpm is slightly above your personal baseline of 72 bpm. This may be attributed to recent physical activity or mild stress. SpO2 at 96% remains within safe range. Temperature is normal at 36.8°C. No immediate intervention is required, but continued monitoring is recommended.',
    recommendations: [
      'Take 5 deep breaths to regulate your heart rate',
      'Ensure adequate hydration — aim for 8 glasses of water today',
      'Consider a 10-minute rest period',
      'Avoid caffeine for the next 2 hours',
    ],
    riskLevel: 'warning',
  };
}

export function generatePrediction(): Prediction {
  return {
    riskLevel: 'warning',
    message:
      'Based on the last 30 minutes of data, there is a moderate probability of your heart rate exceeding 105 bpm in the next 15 minutes if current trend continues.',
    timeframe: 'Next 15–30 minutes',
    confidence: 73,
    factors: [
      'Upward trend in heart rate over last 6 readings',
      'Below-baseline SpO2 variance detected',
      'Historical patterns match pre-stress event profile',
    ],
  };
}

export function generateTrends(): TrendData[] {
  return [
    {
      metric: 'Heart Rate',
      direction: 'increasing',
      change: 8,
      unit: 'bpm',
      status: 'warning',
      description: 'Heart rate has risen by 8 bpm over the last 30 minutes.',
    },
    {
      metric: 'SpO2',
      direction: 'decreasing',
      change: 1.2,
      unit: '%',
      status: 'warning',
      description: 'Oxygen saturation trending slightly downward. Still within safe range.',
    },
    {
      metric: 'Temperature',
      direction: 'stable',
      change: 0.1,
      unit: '°C',
      status: 'normal',
      description: 'Body temperature remains stable and within normal limits.',
    },
  ];
}

export function generateAnalysisSummary(): AnalysisSummary {
  return {
    averageHeartRate: 76,
    averageSpO2: 96.8,
    averageTemperature: 36.7,
    totalReadings: 48,
    criticalEvents: 2,
    warningEvents: 7,
    normalEvents: 39,
  };
}

export function generateUserProfile(): UserProfile {
  return {
    name: 'Alex Carter',
    age: 34,
    gender: 'Male',
    bloodType: 'O+',
    baselineHeartRate: 72,
    baselineSpO2: 98,
    baselineTemperature: 36.6,
    conditions: ['Mild Hypertension', 'Seasonal Allergies'],
    lastCheckup: '2026-03-14',
  };
}
