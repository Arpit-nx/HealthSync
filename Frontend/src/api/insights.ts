import apiClient from './client';
import {
  generateInsightExplain,
  generatePrediction,
} from './mockData';
import type { InsightExplain, Prediction } from '../types';

export async function fetchInsightExplainLatest(): Promise<InsightExplain> {
  try {
    const res = await apiClient.get<InsightExplain>('/insights/explain/latest');
    return res.data;
  } catch {
    return generateInsightExplain();
  }
}

export async function fetchInsightExplainDetailed(): Promise<InsightExplain> {
  try {
    const res = await apiClient.get<InsightExplain>('/insights/explain/detailed');
    return res.data;
  } catch {
    return generateInsightExplain();
  }
}

export async function fetchPrediction(): Promise<Prediction> {
  try {
    const res = await apiClient.get<Prediction>('/insights/prediction');
    return res.data;
  } catch {
    return generatePrediction();
  }
}
