import { Notification } from '../types';

// Mock data for demonstration
const mockNotifications: Notification[] = [
  {
    id: '1',
    userId: '1',
    title: 'New Bid Received',
    message: 'Sarah Wilson submitted a bid for your "Build a Modern E-commerce Website" project',
    type: 'bid',
    relatedId: '1', // bidId
    isRead: false,
    createdAt: new Date('2024-01-11T09:30:00Z'),
  },
  {
    id: '2',
    userId: '1',
    title: 'Milestone Completed',
    message: 'Sarah Wilson completed the "Wireframes & User Flow" milestone',
    type: 'milestone',
    relatedId: '1', // milestoneId
    isRead: false,
    createdAt: new Date('2024-02-08T14:20:00Z'),
  },
  {
    id: '3',
    userId: '1',
    title: 'New Message',
    message: 'You have a new message from Sarah Wilson about your project',
    type: 'message',
    relatedId: '2', // taskId
    isRead: true,
    createdAt: new Date('2024-01-13T11:05:00Z'),
  },
  {
    id: '4',
    userId: '2',
    title: 'Bid Accepted',
    message: 'Your bid for "Mobile App UI/UX Design" has been accepted!',
    type: 'bid',
    relatedId: '1',
    isRead: true,
    createdAt: new Date('2024-01-12T16:45:00Z'),
  },
  {
    id: '5',
    userId: '2',
    title: 'Payment Released',
    message: 'Payment of $400 has been released for the completed milestone',
    type: 'payment',
    relatedId: '1',
    isRead: false,
    createdAt: new Date('2024-02-09T10:15:00Z'),
  },
];

export const getNotifications = async (): Promise<Notification[]> => {
  const currentUserId = localStorage.getItem('token')?.split('-')[3] || '1';
  
  return new Promise((resolve) => {
    setTimeout(() => {
      const userNotifications = mockNotifications
        .filter(notification => notification.userId === currentUserId)
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
      resolve(userNotifications);
    }, 500);
  });
};

export const markAsRead = async (notificationId: string): Promise<Notification> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const notificationIndex = mockNotifications.findIndex(n => n.id === notificationId);
      if (notificationIndex !== -1) {
        mockNotifications[notificationIndex].isRead = true;
        resolve(mockNotifications[notificationIndex]);
      } else {
        reject(new Error('Notification not found'));
      }
    }, 300);
  });
};

export const markAllAsRead = async (): Promise<Notification[]> => {
  const currentUserId = localStorage.getItem('token')?.split('-')[3] || '1';
  
  return new Promise((resolve) => {
    setTimeout(() => {
      mockNotifications.forEach(notification => {
        if (notification.userId === currentUserId) {
          notification.isRead = true;
        }
      });
      
      const userNotifications = mockNotifications.filter(n => n.userId === currentUserId);
      resolve(userNotifications);
    }, 500);
  });
};

export const deleteNotification = async (notificationId: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const notificationIndex = mockNotifications.findIndex(n => n.id === notificationId);
      if (notificationIndex !== -1) {
        mockNotifications.splice(notificationIndex, 1);
        resolve();
      } else {
        reject(new Error('Notification not found'));
      }
    }, 300);
  });
};

// Function to create new notifications (used by other services)
export const createNotification = (notificationData: Omit<Notification, 'id' | 'createdAt'>): Notification => {
  const newNotification: Notification = {
    ...notificationData,
    id: Date.now().toString(),
    createdAt: new Date(),
  };
  
  mockNotifications.unshift(newNotification);
  return newNotification;
};