import { User } from '../types';
import { apiClient } from './api';

// Mock data for demonstration
const mockUsers: User[] = [
  {
    id: '1',
    email: 'client@demo.com',
    firstName: 'John',
    lastName: 'Doe',
    role: 'client',
    bio: 'Experienced project manager looking for quality freelancers.',
    totalSpent: 15000,
    completedProjects: 12,
    rating: 4.8,
    createdAt: new Date('2023-01-15'),
    updatedAt: new Date('2024-01-15'),
    isOnline: true,
  },
  {
    id: '2',
    email: 'freelancer@demo.com',
    firstName: 'Sarah',
    lastName: 'Wilson',
    role: 'freelancer',
    bio: 'Full-stack developer with 8+ years of experience in React, Node.js, and cloud technologies.',
    skills: ['React', 'Node.js', 'TypeScript', 'AWS', 'PostgreSQL'],
    portfolio: ['https://github.com/sarahwilson', 'https://sarahwilson.dev'],
    totalEarnings: 45000,
    completedProjects: 28,
    rating: 4.9,
    createdAt: new Date('2022-06-10'),
    updatedAt: new Date('2024-01-14'),
    isOnline: false,
    lastSeen: new Date('2024-01-14T10:30:00Z'),
  },
  {
    id: '3',
    email: 'admin@demo.com',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin',
    createdAt: new Date('2022-01-01'),
    updatedAt: new Date('2024-01-15'),
    isOnline: true,
  },
];

export const login = async (credentials: { email: string; password: string }) => {
  // Mock login - in real app, this would make an API call
  return new Promise<{ user: User; token: string }>((resolve, reject) => {
    setTimeout(() => {
      const user = mockUsers.find(u => u.email === credentials.email);
      if (user && credentials.password === 'demo123') {
        resolve({
          user,
          token: `mock-jwt-token-${user.id}`,
        });
      } else {
        reject(new Error('Invalid credentials'));
      }
    }, 1000);
  });
};

export const register = async (userData: {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'client' | 'freelancer';
}) => {
  // Mock registration
  return new Promise<{ user: User; token: string }>((resolve, reject) => {
    setTimeout(() => {
      const existingUser = mockUsers.find(u => u.email === userData.email);
      if (existingUser) {
        reject(new Error('User already exists'));
        return;
      }

      const newUser: User = {
        id: Date.now().toString(),
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        role: userData.role,
        createdAt: new Date(),
        updatedAt: new Date(),
        totalEarnings: 0,
        totalSpent: 0,
        completedProjects: 0,
        rating: 0,
        isOnline: true,
      };

      mockUsers.push(newUser);
      
      resolve({
        user: newUser,
        token: `mock-jwt-token-${newUser.id}`,
      });
    }, 1000);
  });
};

export const getCurrentUser = async (): Promise<User> => {
  const token = localStorage.getItem('token');
  const userId = token?.split('-')[3]; // Extract user ID from mock token
  
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = mockUsers.find(u => u.id === userId);
      if (user) {
        resolve(user);
      } else {
        reject(new Error('User not found'));
      }
    }, 500);
  });
};

export const updateProfile = async (profileData: Partial<User>): Promise<User> => {
  const token = localStorage.getItem('token');
  const userId = token?.split('-')[3];
  
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const userIndex = mockUsers.findIndex(u => u.id === userId);
      if (userIndex !== -1) {
        mockUsers[userIndex] = { 
          ...mockUsers[userIndex], 
          ...profileData,
          updatedAt: new Date() 
        };
        resolve(mockUsers[userIndex]);
      } else {
        reject(new Error('User not found'));
      }
    }, 500);
  });
};

export const forgotPassword = async (email: string) => {
  return new Promise<{ message: string }>((resolve) => {
    setTimeout(() => {
      resolve({ message: 'Password reset email sent' });
    }, 1000);
  });
};

export const resetPassword = async (token: string, password: string) => {
  return new Promise<{ message: string }>((resolve) => {
    setTimeout(() => {
      resolve({ message: 'Password reset successfully' });
    }, 1000);
  });
};