import { Bid } from '../types';

// Mock data for demonstration
const mockBids: Bid[] = [
  {
    id: '1',
    taskId: '1',
    freelancerId: '2',
    amount: 3200,
    coverLetter: `Hi! I'm excited to work on your e-commerce website project. With over 8 years of experience in full-stack development, I have successfully built multiple e-commerce platforms using React, Node.js, and modern payment systems.

    I understand you need a complete solution including product catalog, shopping cart, payment processing, and admin dashboard. I can deliver a high-quality, scalable solution that meets all your requirements.

    My approach includes:
    - Modern responsive design with excellent user experience
    - Secure payment integration with Stripe
    - Robust backend API with proper authentication
    - Comprehensive admin dashboard for inventory management
    - SEO optimization and performance optimization

    I'm confident I can deliver this project within your timeline and budget. I'd love to discuss the specific requirements in more detail.`,
    proposedTimeline: 45,
    milestones: [
      {
        id: '1',
        title: 'UI/UX Design & Wireframes',
        description: 'Complete design system, wireframes, and visual mockups',
        amount: 800,
        dueDate: new Date('2024-02-01'),
      },
      {
        id: '2',
        title: 'Frontend Development',
        description: 'React frontend with responsive design and all user-facing features',
        amount: 1200,
        dueDate: new Date('2024-02-20'),
      },
      {
        id: '3',
        title: 'Backend API & Database',
        description: 'Complete backend API, database design, and authentication system',
        amount: 800,
        dueDate: new Date('2024-03-05'),
      },
      {
        id: '4',
        title: 'Payment Integration & Testing',
        description: 'Stripe payment integration, admin dashboard, and comprehensive testing',
        amount: 400,
        dueDate: new Date('2024-03-15'),
      },
    ],
    portfolioExamples: [
      'https://github.com/sarahwilson/ecommerce-project',
      'https://demo-store.sarahwilson.dev',
    ],
    questions: 'Do you have a preferred payment gateway besides Stripe? Are there any specific design preferences or brand guidelines I should follow?',
    status: 'pending',
    createdAt: new Date('2024-01-11'),
    updatedAt: new Date('2024-01-11'),
  },
  {
    id: '2',
    taskId: '1',
    freelancerId: '3',
    amount: 2800,
    coverLetter: 'I can build your e-commerce website using React and Node.js. I have experience with similar projects and can deliver quality work within your budget and timeline.',
    proposedTimeline: 50,
    milestones: [
      {
        id: '1',
        title: 'Project Setup & Design',
        description: 'Initial setup and design implementation',
        amount: 1000,
        dueDate: new Date('2024-02-15'),
      },
      {
        id: '2',
        title: 'Development & Integration',
        description: 'Complete development and payment integration',
        amount: 1800,
        dueDate: new Date('2024-03-15'),
      },
    ],
    portfolioExamples: [],
    status: 'pending',
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-12'),
  },
];

export const getTaskBids = async (taskId: string): Promise<Bid[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const taskBids = mockBids.filter(bid => bid.taskId === taskId);
      resolve(taskBids);
    }, 500);
  });
};

export const createBid = async (bidData: Omit<Bid, 'id' | 'createdAt' | 'updatedAt' | 'status'>): Promise<Bid> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newBid: Bid = {
        ...bidData,
        id: Date.now().toString(),
        status: 'pending',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      mockBids.push(newBid);
      resolve(newBid);
    }, 1000);
  });
};

export const updateBidStatus = async (bidId: string, status: 'accepted' | 'rejected'): Promise<Bid> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const bidIndex = mockBids.findIndex(bid => bid.id === bidId);
      if (bidIndex !== -1) {
        mockBids[bidIndex] = { 
          ...mockBids[bidIndex], 
          status,
          updatedAt: new Date() 
        };
        resolve(mockBids[bidIndex]);
      } else {
        reject(new Error('Bid not found'));
      }
    }, 500);
  });
};

export const getMyBids = async (): Promise<Bid[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Mock: return bids by current user (assuming freelancer with id '2')
      const userBids = mockBids.filter(bid => bid.freelancerId === '2');
      resolve(userBids);
    }, 500);
  });
};

export const deleteBid = async (bidId: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const bidIndex = mockBids.findIndex(bid => bid.id === bidId);
      if (bidIndex !== -1) {
        mockBids.splice(bidIndex, 1);
        resolve();
      } else {
        reject(new Error('Bid not found'));
      }
    }, 500);
  });
};