export type VitalStatus = 'normal' | 'warning' | 'critical';

export interface VitalReading {
  id: string;
  timestamp: string;
  heartRate: number;
  spO2: number;
  temperature: number;
  status: VitalStatus;
  insight?: string;
}

export interface LatestVitals {
  heartRate: number;
  spO2: number;
  temperature: number;
  status: VitalStatus;
  timestamp: string;
}

export interface HistoryPoint {
  time: string;
  heartRate: number;
  spO2: number;
  timestamp: string;
}

export interface InsightExplain {
  summary: string;
  details: string;
  recommendations: string[];
  riskLevel: VitalStatus;
}

export interface Prediction {
  riskLevel: VitalStatus;
  message: string;
  timeframe: string;
  confidence: number;
  factors: string[];
}

export interface TrendData {
  metric: string;
  direction: 'increasing' | 'decreasing' | 'stable';
  change: number;
  unit: string;
  status: VitalStatus;
  description: string;
}

export interface AnalysisSummary {
  averageHeartRate: number;
  averageSpO2: number;
  averageTemperature: number;
  totalReadings: number;
  criticalEvents: number;
  warningEvents: number;
  normalEvents: number;
}

export interface UserProfile {
  name: string;
  age: number;
  gender: string;
  bloodType: string;
  baselineHeartRate: number;
  baselineSpO2: number;
  baselineTemperature: number;
  conditions: string[];
  lastCheckup: string;
}
