import { Task, SearchFilters, TaskCategory } from '../types';

// Mock data for demonstration
const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Build a Modern E-commerce Website',
    description: 'I need a full-featured e-commerce website built with React and Node.js. The site should include product catalog, shopping cart, payment processing, user authentication, and admin dashboard. Looking for someone with experience in modern web development practices.',
    category: 'web_development',
    budget: { min: 2000, max: 4000, type: 'fixed' },
    deadline: new Date('2024-03-15'),
    status: 'open',
    clientId: '1',
    skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Stripe API'],
    attachments: [],
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
    bidsCount: 12,
    viewsCount: 89,
  },
  {
    id: '2',
    title: 'Mobile App UI/UX Design',
    description: 'Looking for a talented designer to create modern, intuitive UI/UX designs for a fitness tracking mobile app. Need wireframes, mockups, and a complete design system. The app should have a clean, motivating design that encourages daily use.',
    category: 'design',
    budget: { min: 800, max: 1500, type: 'fixed' },
    deadline: new Date('2024-02-28'),
    status: 'in_progress',
    clientId: '1',
    selectedFreelancerId: '2',
    skills: ['UI/UX Design', 'Figma', 'Mobile Design', 'Design Systems'],
    attachments: [],
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-12'),
    bidsCount: 8,
    viewsCount: 45,
  },
  {
    id: '3',
    title: 'Content Writing for Tech Blog',
    description: 'Need experienced technical writer to create 10 high-quality blog posts about emerging technologies, AI, and software development trends. Each article should be 1500-2000 words, well-researched, and SEO optimized.',
    category: 'writing',
    budget: { min: 500, max: 800, type: 'fixed' },
    deadline: new Date('2024-03-01'),
    status: 'open',
    clientId: '1',
    skills: ['Technical Writing', 'SEO', 'Content Strategy', 'Technology'],
    attachments: [],
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-08'),
    bidsCount: 6,
    viewsCount: 34,
  },
  {
    id: '4',
    title: 'Python Data Analysis Script',
    description: 'Need a Python script to analyze customer data from CSV files. The script should generate visualizations, statistical summaries, and export results to Excel. Experience with pandas, matplotlib, and seaborn required.',
    category: 'other',
    budget: { min: 300, max: 600, type: 'fixed' },
    deadline: new Date('2024-02-20'),
    status: 'open',
    clientId: '1',
    skills: ['Python', 'Data Analysis', 'Pandas', 'Matplotlib', 'Excel'],
    attachments: [],
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-12'),
    bidsCount: 4,
    viewsCount: 28,
  },
  {
    id: '5',
    title: 'Social Media Marketing Campaign',
    description: 'Looking for a social media expert to create and manage a 3-month marketing campaign for a new SaaS product. Need strategy, content creation, and performance tracking across LinkedIn, Twitter, and Facebook.',
    category: 'marketing',
    budget: { min: 1200, max: 2000, type: 'fixed' },
    deadline: new Date('2024-04-01'),
    status: 'open',
    clientId: '1',
    skills: ['Social Media Marketing', 'Content Creation', 'Analytics', 'SaaS Marketing'],
    attachments: [],
    createdAt: new Date('2024-01-14'),
    updatedAt: new Date('2024-01-14'),
    bidsCount: 9,
    viewsCount: 67,
  },
];

export const getTasks = async (page: number = 1, filters?: SearchFilters) => {
  return new Promise<{
    tasks: Task[];
    pagination: { currentPage: number; totalPages: number; totalItems: number };
  }>((resolve) => {
    setTimeout(() => {
      let filteredTasks = [...mockTasks];

      // Apply filters
      if (filters?.category) {
        filteredTasks = filteredTasks.filter(task => task.category === filters.category);
      }

      if (filters?.budget) {
        filteredTasks = filteredTasks.filter(task => 
          task.budget.min >= filters.budget!.min && task.budget.max <= filters.budget!.max
        );
      }

      if (filters?.skills && filters.skills.length > 0) {
        filteredTasks = filteredTasks.filter(task => 
          filters.skills!.some(skill => task.skills.includes(skill))
        );
      }

      if (filters?.deadline) {
        const now = new Date();
        const filterDate = new Date(now);
        
        switch (filters.deadline) {
          case 'week':
            filterDate.setDate(now.getDate() + 7);
            break;
          case 'month':
            filterDate.setMonth(now.getMonth() + 1);
            break;
          case 'three_months':
            filterDate.setMonth(now.getMonth() + 3);
            break;
        }
        
        filteredTasks = filteredTasks.filter(task => task.deadline <= filterDate);
      }

      // Apply sorting
      if (filters?.sortBy) {
        switch (filters.sortBy) {
          case 'newest':
            filteredTasks.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
            break;
          case 'budget_high':
            filteredTasks.sort((a, b) => b.budget.max - a.budget.max);
            break;
          case 'budget_low':
            filteredTasks.sort((a, b) => a.budget.min - b.budget.min);
            break;
          case 'deadline':
            filteredTasks.sort((a, b) => a.deadline.getTime() - b.deadline.getTime());
            break;
        }
      }

      // Pagination
      const itemsPerPage = 10;
      const startIndex = (page - 1) * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;
      const paginatedTasks = filteredTasks.slice(startIndex, endIndex);

      resolve({
        tasks: paginatedTasks,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(filteredTasks.length / itemsPerPage),
          totalItems: filteredTasks.length,
        },
      });
    }, 800);
  });
};

export const getTaskById = async (id: string): Promise<Task> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const task = mockTasks.find(t => t.id === id);
      if (task) {
        // Increment view count
        task.viewsCount = (task.viewsCount || 0) + 1;
        resolve(task);
      } else {
        reject(new Error('Task not found'));
      }
    }, 500);
  });
};

export const createTask = async (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'status' | 'clientId'>): Promise<Task> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newTask: Task = {
        ...taskData,
        id: Date.now().toString(),
        status: 'open',
        clientId: '1', // Mock current user
        createdAt: new Date(),
        updatedAt: new Date(),
        bidsCount: 0,
        viewsCount: 0,
      };
      
      mockTasks.unshift(newTask);
      resolve(newTask);
    }, 1000);
  });
};

export const updateTask = async (id: string, data: Partial<Task>): Promise<Task> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const taskIndex = mockTasks.findIndex(t => t.id === id);
      if (taskIndex !== -1) {
        mockTasks[taskIndex] = { 
          ...mockTasks[taskIndex], 
          ...data,
          updatedAt: new Date() 
        };
        resolve(mockTasks[taskIndex]);
      } else {
        reject(new Error('Task not found'));
      }
    }, 500);
  });
};

export const deleteTask = async (id: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const taskIndex = mockTasks.findIndex(t => t.id === id);
      if (taskIndex !== -1) {
        mockTasks.splice(taskIndex, 1);
        resolve();
      } else {
        reject(new Error('Task not found'));
      }
    }, 500);
  });
};

export const getMyTasks = async (): Promise<Task[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Mock: return tasks created by current user
      const userTasks = mockTasks.filter(task => task.clientId === '1');
      resolve(userTasks);
    }, 500);
  });
};

export const getCategories = (): TaskCategory[] => {
  return [
    'web_development',
    'mobile_development',
    'design',
    'writing',
    'marketing',
    'data_entry',
    'virtual_assistant',
    'translation',
    'video_editing',
    'other',
  ];
};

export const getPopularSkills = (): string[] => {
  return [
    'React', 'Node.js', 'TypeScript', 'JavaScript', 'Python',
    'UI/UX Design', 'Figma', 'Adobe Creative Suite', 'WordPress',
    'Content Writing', 'SEO', 'Social Media Marketing', 'Google Ads',
    'Data Analysis', 'Excel', 'PowerBI', 'SQL', 'AWS',
    'Mobile Development', 'Flutter', 'React Native', 'iOS', 'Android',
    'Video Editing', 'After Effects', 'Premiere Pro', 'Photography',
    'Translation', 'Copywriting', 'Technical Writing', 'Project Management',
  ];
};