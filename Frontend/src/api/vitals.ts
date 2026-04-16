import apiClient from './client';
import {
  generateLatestVitals,
  generateHistoryPoints,
  generateVitalHistory,
} from './mockData';
import type { LatestVitals, HistoryPoint, VitalReading } from '../types';

export async function fetchLatestVitals(): Promise<LatestVitals> {
  try {
    const res = await apiClient.get<LatestVitals>('/vitals/latest');
    return res.data;
  } catch {
    return generateLatestVitals();
  }
}

export async function fetchVitalsHistory(limit = 10): Promise<HistoryPoint[]> {
  try {
    const res = await apiClient.get<HistoryPoint[]>(`/vitals/history?limit=${limit}`);
    return res.data;
  } catch {
    return generateHistoryPoints(limit);
  }
}

export async function fetchFullHistory(hours = 24): Promise<VitalReading[]> {
  try {
    const res = await apiClient.get<VitalReading[]>(`/vitals/history?hours=${hours}`);
    return res.data;
  } catch {
    return generateVitalHistory(hours);
  }
}
