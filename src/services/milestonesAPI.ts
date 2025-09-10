// src/services/milestonesAPI.ts
import { apiClient } from './api';
import { Milestone } from '../types';

interface CreateMilestoneData {
  title: string;
  description: string;
  amount: number;
  dueDate: string | null;
}

interface UpdateMilestoneData extends Partial<CreateMilestoneData> {
  status?: Milestone['status'];
}

export const milestonesAPI = {
  getMilestones: async (taskId: string): Promise<Milestone[]> => {
    const { data } = await apiClient.get<{ success: boolean; data: Milestone[] }>(
      `/tasks/${taskId}/milestones`
    );
    return data.data;
  },

  createMilestone: async (taskId: string, milestoneData: CreateMilestoneData): Promise<Milestone> => {
    const { data } = await apiClient.post<{ success: boolean; data: Milestone }>(
      `/tasks/${taskId}/milestones`,
      milestoneData
    );
    return data.data;
  },

  updateMilestone: async (milestoneId: string, updateData: UpdateMilestoneData): Promise<Milestone> => {
    const { data } = await apiClient.patch<{ success: boolean; data: Milestone }>(
      `/milestones/${milestoneId}`,
      updateData
    );
    return data.data;
  },

  deleteMilestone: async (milestoneId: string): Promise<void> => {
    await apiClient.delete(`/milestones/${milestoneId}`);
  },

  updateStatus: async (milestoneId: string, status: Milestone['status']): Promise<Milestone> => {
    const { data } = await apiClient.patch<{ success: boolean; data: Milestone }>(
      `/milestones/${milestoneId}`,
      { status }
    );
    return data.data;
  }
};