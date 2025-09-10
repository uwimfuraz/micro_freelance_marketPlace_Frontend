// src/types/index.ts

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: "client" | "freelancer" | "admin";
  avatar?: string;
  bio?: string;
  skills?: string[];
  portfolio?: string[];
  rating?: number | string;
  totalEarnings?: number | string;
  totalSpent?: number | string;
  completedProjects?: number;
  // FIXED: Changed Date to string for Redux serializability
  createdAt: string;
  updatedAt: string;
  isOnline?: boolean;
  lastSeen?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  
  category: TaskCategory; 
  categoryId: string;
  budgetMin: number | string;
  budgetMax: number | string;
  budgetType: 'fixed' | 'hourly';

  deadline: string;
  status: 'open' | 'in_progress' | 'completed' | 'cancelled';
  clientId: string;
  client?: {
    id: string;
    firstName: string;
    lastName: string;
    avatar?: string;
    completedProjects?: number;
  };
  selectedFreelancerId?: string;
  attachments?: string[];
  skills: string[];
  createdAt: string;
  updatedAt: string;
  bidsCount?: number;
  viewsCount?: number;
}
export interface Bid {
  id: string;
  taskId: string;
  freelancerId: string;
  amount: number | string;
  coverLetter: string;
  proposedTimelineDays: number;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string; // ISO String
  updatedAt: string; // ISO String

  // This data is included from the backend for displaying in lists
  freelancer?: {
    id: string;
    firstName: string;
    lastName: string;
    avatar?: string;
    rating?: string | number; 
    completedProjects?: number;
  };

  // This data is included for the "My Bids" page
  task?: {
    id: string;
    title: string;
  };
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
  title: string;
  description: string;
  amount: number;
  dueDate: string | null;
  status:
    | "pending"
    | "in_review"
    | "approved"
    | "revision_requested"
    | "completed";
  taskId: string;
  createdAt: string;
  updatedAt: string;
}

export interface SearchFilters {
  category?: TaskCategory;
  skills?: string[];
  deadline?: "week" | "month" | "three_months";
  budget?: { min: number; max: number };
  searchTerm?: string;
}

export interface Message {
  id: string;
  taskId?: string;
  conversationId?: string;
  senderId: string;
  sender?: {
    id: string;
    firstName: string;
    lastName: string;
    avatar?: string;
  };
  receiverId?: string;
  content: string;
  attachments?: string[];
  timestamp: Date;
  isRead: boolean;
  messageType: "text" | "file" | "system";
}

export interface Conversation {
  id: string;
  name?: string;
  participants: User[];
  messages?: Message[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: "task" | "bid" | "milestone" | "payment" | "message" | "system";
  relatedId?: string;
  relatedTaskId?: string;
  relatedBidId?: string;
  relatedMilestoneId?: string;
  relatedMessageId?: string;
  isRead: boolean;
  createdAt: string;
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
  status: "pending" | "completed" | "failed" | "refunded";
  paymentMethod: string;
  transactionId?: string;
  createdAt: string;
  completedAt?: string;
}

export type TaskCategory = {
  id: string;
  name: string;
  description?: string;
  icon?: string;
};

export interface DashboardStats {
  activeTasks: number;
  completedTasks: number;
  totalTasks: number;
  totalEarnings: number;
  totalSpent: number;
  rating: number;
}

export interface QuickActionItem {
  id: string;
  label: string;
  link: string;
}

// Define the payload for registerAsync, to explicitly include password
export interface RegisterApiPayload {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: "client" | "freelancer";
}
