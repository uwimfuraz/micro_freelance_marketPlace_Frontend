// src/services/authAPI.ts
import { User, RegisterApiPayload } from '../types'; // Import RegisterApiPayload
import { apiClient } from './api';

type AuthResponse = {
  success?: boolean;
  data?: { user: User; token: string };
  user?: User;
  token?: string;
  message?: string;
};

export const login = async (credentials: { email: string; password: string }) => {
  const { data } = await apiClient.post<AuthResponse>('/auth/login', credentials);
  const token = data?.data?.token ?? data?.token;
  const user = data?.data?.user ?? data?.user;
  if (!token || !user) throw new Error('Invalid login response');
  localStorage.setItem('token', token);
  return { user, token };
};

// Use RegisterApiPayload for clarity
export const register = async (userData: RegisterApiPayload) => {
  const { data } = await apiClient.post<AuthResponse>('/auth/register', userData);
  const token = data?.data?.token ?? data?.token;
  const user = data?.data?.user ?? data?.user;
  if (!token || !user) throw new Error('Invalid register response');
  return { user, token };
};

export const getCurrentUser = async (): Promise<User> => {
  const { data } = await apiClient.get<{ success: boolean; data: User }>('/auth/me');
  return data.data;
};

export const updateProfile = async (profileData: Partial<User>): Promise<User> => {
  const { data } = await apiClient.patch<{ success: boolean; data: User }>('/users/me', profileData);
  return data.data;
};

export const forgotPassword = async (email: string) => {
  const { data } = await apiClient.post<{ success: boolean; message: string }>('/auth/forgot-password', { email });
  return data;
};

export const resetPassword = async (token: string, password: string) => {
  const { data } = await apiClient.post<{ success: boolean; message: string }>('/auth/reset-password', { token, password });
  return data;
};

export const verifyEmail = async (payload: { email: string; code: string }) => {
  const { data } = await apiClient.post<{ success: boolean; message: string }>('/auth/verify-email', payload);
  return data;
};

export const resendVerification = async (payload: { email: string }) => {
  const { data } = await apiClient.post<{ success: boolean; message: string }>('/auth/resend-verification', payload);
  return data;
};