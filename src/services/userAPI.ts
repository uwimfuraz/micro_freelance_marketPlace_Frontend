import { User } from '../types';
import { apiClient } from './api';

export const updateUserProfile = async (userId: string, userData: Partial<User>) => {
  const res = await apiClient.patch<{ success: boolean; data: User }>(
    `/users/${userId}`,
    userData
  );
  return res.data.data;
};

export const getUserProfile = async (userId: string) => {
  const res = await apiClient.get<{ success: boolean; data: User }>(
    `/users/${userId}`
  );
  return res.data.data;
};