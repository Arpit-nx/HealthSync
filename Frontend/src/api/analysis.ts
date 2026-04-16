import apiClient from './client';
import {
  generateTrends,
  generateAnalysisSummary,
  generateUserProfile,
} from './mockData';
import type { TrendData, AnalysisSummary, UserProfile } from '../types';

export async function fetchTrends(): Promise<TrendData[]> {
  try {
    const res = await apiClient.get<TrendData[]>('/analysis/trends');
    return res.data;
  } catch {
    return generateTrends();
  }
}

export async function fetchAnalysisSummary(): Promise<AnalysisSummary> {
  try {
    const res = await apiClient.get<AnalysisSummary>('/analysis/summary');
    return res.data;
  } catch {
    return generateAnalysisSummary();
  }
}

export async function fetchUserProfile(): Promise<UserProfile> {
  try {
    const res = await apiClient.get<UserProfile>('/user/profile');
    return res.data;
  } catch {
    return generateUserProfile();
  }
}
