// src/services/tasksAPI.ts
import { apiClient } from './api';
import { Task, SearchFilters, TaskCategory, Bid } from '../types';

interface TasksResponse {
  data: Task[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
  };
}

interface TaskBidsResponse {
  success: boolean;
  data: {
    bids: Bid[];
    task: Task;
  };
}

export const getTasks = async (page: number, filters?: SearchFilters): Promise<TasksResponse> => {
  const { data } = await apiClient.get<TasksResponse>('/tasks', {
    params: {
      page,
      searchTerm: filters?.searchTerm,
      category: filters?.category?.id,
      skills: filters?.skills?.join(','),
      deadline: filters?.deadline,
      budgetMin: filters?.budget?.min,
      budgetMax: filters?.budget?.max,
    }
  });
  return data;
};

export const getTaskById = async (id: string): Promise<Task> => {
  const { data } = await apiClient.get<{ success: boolean; data: Task }>(`/tasks/${id}`);
  return data.data;
};

export const createTask = async (taskData: {
  title: string;
  description: string;
  budgetMin: number;
  budgetMax: number;
  budgetType: 'fixed' | 'hourly';
  deadline: string;
  categoryName: string;
  skills: string[];
}) => {
  const { data } = await apiClient.post<{ success: boolean; data: Task }>('/tasks', taskData);
  return data.data;
};

export const getMyTasks = async (): Promise<Task[]> => {
  const { data } = await apiClient.get<{ success: boolean; data: Task[] }>('/tasks/my');
  return data.data;
};

export const getTaskBids = async (taskId: string): Promise<TaskBidsResponse['data']> => {
  const { data } = await apiClient.get<TaskBidsResponse>(`/tasks/${taskId}/bids`);
  return data.data;
};

export const acceptBid = async (taskId: string, bidId: string) => {
  const { data } = await apiClient.post<{ success: boolean; message: string }>(`/tasks/${taskId}/accept-bid`, { bidId });
  return data;
};

export const submitBid = async (taskId: string, bidData: {
  amount: number;
  coverLetter: string;
  proposedTimelineDays: number;
}) => {
  const { data } = await apiClient.post<{ success: boolean; data: Bid }>(`/tasks/${taskId}/bids`, bidData);
  return data.data;
};

export const getCategories = async (): Promise<TaskCategory[]> => {
  const { data } = await apiClient.get<{ success: boolean; data: TaskCategory[] }>('/categories');
  return data.data;
};

export const getPopularSkills = async (): Promise<string[]> => {
  const { data } = await apiClient.get<{ success: boolean; data: string[] }>('/skills/popular');
  return data.data;
};

export function updateTask(_id: string, _data: Partial<Task>): Promise<Task> {
  console.warn("updateTask function is a placeholder and not implemented.");
  return Promise.reject(new Error("Function not implemented."));
}