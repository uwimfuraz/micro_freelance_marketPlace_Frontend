import { Milestone } from '../types';

// Mock data for demonstration
const mockMilestones: Milestone[] = [
  {
    id: '1',
    taskId: '2', // Mobile App UI/UX Design task
    title: 'Wireframes & User Flow',
    description: 'Create detailed wireframes for all app screens and user journey mapping',
    amount: 400,
    dueDate: new Date('2024-02-10'),
    status: 'approved',
    deliverables: ['wireframes.pdf', 'user-flow-diagram.png'],
    feedback: 'Great work! The wireframes are exactly what we needed.',
    completedAt: new Date('2024-02-08'),
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-02-09'),
  },
  {
    id: '2',
    taskId: '2',
    title: 'UI Design System',
    description: 'Design system with colors, typography, components, and style guide',
    amount: 600,
    dueDate: new Date('2024-02-20'),
    status: 'in_review',
    deliverables: ['design-system.fig', 'component-library.pdf'],
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-02-18'),
  },
  {
    id: '3',
    taskId: '2',
    title: 'Final Mockups & Prototypes',
    description: 'High-fidelity mockups and interactive prototypes for all screens',
    amount: 500,
    dueDate: new Date('2024-02-28'),
    status: 'pending',
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-12'),
  },
];

export const getTaskMilestones = async (taskId: string): Promise<Milestone[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const taskMilestones = mockMilestones.filter(milestone => milestone.taskId === taskId);
      resolve(taskMilestones);
    }, 500);
  });
};

export const createMilestone = async (
  milestoneData: Omit<Milestone, 'id' | 'createdAt' | 'updatedAt' | 'status'>
): Promise<Milestone> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newMilestone: Milestone = {
        ...milestoneData,
        id: Date.now().toString(),
        status: 'pending',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      mockMilestones.push(newMilestone);
      resolve(newMilestone);
    }, 1000);
  });
};

export const updateMilestoneStatus = async (
  milestoneId: string,
  status: 'approved' | 'revision_requested',
  feedback?: string
): Promise<Milestone> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const milestoneIndex = mockMilestones.findIndex(m => m.id === milestoneId);
      if (milestoneIndex !== -1) {
        const milestone = mockMilestones[milestoneIndex];
        mockMilestones[milestoneIndex] = { 
          ...milestone,
          status,
          feedback,
          completedAt: status === 'approved' ? new Date() : milestone.completedAt,
          updatedAt: new Date() 
        };
        resolve(mockMilestones[milestoneIndex]);
      } else {
        reject(new Error('Milestone not found'));
      }
    }, 500);
  });
};

export const submitMilestone = async (
  milestoneId: string,
  deliverables: string[]
): Promise<Milestone> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const milestoneIndex = mockMilestones.findIndex(m => m.id === milestoneId);
      if (milestoneIndex !== -1) {
        mockMilestones[milestoneIndex] = { 
          ...mockMilestones[milestoneIndex],
          status: 'in_review',
          deliverables,
          updatedAt: new Date() 
        };
        resolve(mockMilestones[milestoneIndex]);
      } else {
        reject(new Error('Milestone not found'));
      }
    }, 500);
  });
};

export const deleteMilestone = async (milestoneId: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const milestoneIndex = mockMilestones.findIndex(m => m.id === milestoneId);
      if (milestoneIndex !== -1) {
        mockMilestones.splice(milestoneIndex, 1);
        resolve();
      } else {
        reject(new Error('Milestone not found'));
      }
    }, 500);
  });
};