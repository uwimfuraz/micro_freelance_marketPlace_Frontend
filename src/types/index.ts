export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'client' | 'freelancer' | 'admin';
  avatar?: string;
  bio?: string;
  skills?: string[];
  portfolio?: string[];
  rating?: number;
  totalEarnings?: number;
  totalSpent?: number;
  completedProjects?: number;
  createdAt: Date;
  updatedAt: Date;
  isOnline?: boolean;
  lastSeen?: Date;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  budget: {
    min: number;
    max: number;
    type: 'fixed' | 'hourly';
  };
  deadline: Date;
  status: 'open' | 'in_progress' | 'completed' | 'cancelled';
  clientId: string;
  selectedFreelancerId?: string;
  attachments?: string[];
  skills: string[];
  createdAt: Date;
  updatedAt: Date;
  bidsCount?: number;
  viewsCount?: number;
}

export interface Bid {
  id: string;
  taskId: string;
  freelancerId: string;
  amount: number;
  coverLetter: string;
  proposedTimeline: number; // days
  milestones: BidMilestone[];
  portfolioExamples: string[];
  questions?: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: Date;
  updatedAt: Date;
}

export interface BidMilestone {
  id: string;
  title: string;
  description: string;
  amount: number;
  dueDate: Date;
}

export interface Milestone {
  id: string;
  taskId: string;
  title: string;
  description: string;
  amount: number;
  dueDate: Date;
  status: 'pending' | 'in_review' | 'approved' | 'revision_requested';
  deliverables?: string[];
  feedback?: string;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Message {
  id: string;
  taskId: string;
  senderId: string;
  content: string;
  attachments?: string[];
  timestamp: Date;
  isRead: boolean;
  messageType: 'text' | 'file' | 'system';
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'task' | 'bid' | 'milestone' | 'payment' | 'message' | 'system';
  relatedId?: string;
  isRead: boolean;
  createdAt: Date;
}

export interface Payment {
  id: string;
  taskId: string;
  milestoneId?: string;
  fromUserId: string;
  toUserId: string;
  amount: number;
  platformFee: number;
  netAmount: number;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  paymentMethod: string;
  transactionId?: string;
  createdAt: Date;
  completedAt?: Date;
}

export type TaskCategory = 
  | 'web_development'
  | 'mobile_development'
  | 'design'
  | 'writing'
  | 'marketing'
  | 'data_entry'
  | 'virtual_assistant'
  | 'translation'
  | 'video_editing'
  | 'other';

export interface SearchFilters {
  category?: TaskCategory;
  budget?: { min: number; max: number };
  skills?: string[];
  deadline?: 'week' | 'month' | 'three_months';
  sortBy?: 'newest' | 'budget_high' | 'budget_low' | 'deadline';
}

export interface DashboardStats {
  totalTasks: number;
  activeTasks: number;
  completedTasks: number;
  totalEarnings: number;
  totalSpent: number;
  rating: number;
  responseTime: string;
}