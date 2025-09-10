// src/services/bidsAPI.ts
import { apiClient } from './api';
import { Bid } from '../types';

export const getMyBids = async (): Promise<Bid[]> => {
  const res = await apiClient.get<{ success: boolean; data: Bid[] }>('/bids/my');
  return res.data.data;
};

export const getTaskBids = async (taskId: string): Promise<Bid[]> => {
  const res = await apiClient.get<{ success: boolean; data: Bid[] }>(`/tasks/${taskId}/bids`);
  return res.data.data;
}

export const createBid = async (bidData: Omit<Bid, 'id' | 'createdAt' | 'updatedAt' | 'status'>): Promise<Bid> => {
  const res = await apiClient.post<{ success: boolean; data: Bid }>('/bids', bidData);
  return res.data.data;
}

export const updateBidStatus = async (bidId: string, status: 'accepted' | 'rejected'): Promise<Bid> => {
  const res = await apiClient.patch<{ success: boolean; data: Bid }>(`/bids/${bidId}/status`, { status });
  return res.data.data;
}