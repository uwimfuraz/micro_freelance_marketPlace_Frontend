import { apiClient } from './api';
import { User } from '../types';

interface FreelancersResponse {
  success: boolean;
  data: User[];
  pagination: {
    total: number;
    totalPages: number;
    currentPage: number;
    limit: number;
  };
}

interface GetFreelancersParams {
  page?: number;
  limit?: number;
  skills?: string[];
  minRating?: number;
  search?: string;
}

export const getFreelancers = async (params: GetFreelancersParams): Promise<FreelancersResponse> => {
  const { data } = await apiClient.get('/freelancers', {
    params: {
      ...params,
      skills: params.skills?.join(','), // Convert array to comma-separated string for the API
    },
  });
  return data;
};``