// src/services/dashboardAPI.ts
import { apiClient } from './api';
import { DashboardStats, QuickActionItem, Task, Bid } from '../types';

interface DashboardStatsResponse {
  success: boolean;
  data: DashboardStats;
}

interface RecentActivityResponse {
  success: boolean;
  data: {
    tasks: Task[];
  };
}

interface QuickActionsResponse {
  success: boolean;
  data: QuickActionItem[];
}

export const getDashboardStats = async (): Promise<DashboardStats> => {
  const { data } = await apiClient.get<DashboardStatsResponse>('/dashboard/stats');
  return data.data;
};

export const getRecentActivity = async (): Promise<RecentActivityResponse['data']> => {
  const { data } = await apiClient.get<RecentActivityResponse>('/dashboard/activity');
  return data.data;
};

export const getQuickActions = async (): Promise<QuickActionItem[]> => {
  const { data } = await apiClient.get<QuickActionsResponse>('/dashboard/quick-actions');
  return data.data;
};

export type DashboardSummary = {
  counts: { bids: number; activeContracts: number; milestonesDue: number };
  recent: { bids: Bid[]; tasks: Task[] };
};

export const getFreelancerSummary = async (): Promise<DashboardSummary> => {
  const { data } = await apiClient.get<{ success: boolean; data: DashboardSummary }>('/dashboard/summary');
  return data.data;
};