import { Message } from '../types';

// Mock data for demonstration
const mockMessages: Message[] = [
  {
    id: '1',
    taskId: '2',
    senderId: '1',
    content: 'Hi Sarah! I just reviewed your portfolio and I\'m impressed with your previous work. I have a few questions about the project timeline.',
    timestamp: new Date('2024-01-13T10:00:00Z'),
    isRead: true,
    messageType: 'text',
  },
  {
    id: '2',
    taskId: '2',
    senderId: '2',
    content: 'Thank you! I\'m excited to work on this project. What specific questions do you have about the timeline?',
    timestamp: new Date('2024-01-13T10:15:00Z'),
    isRead: true,
    messageType: 'text',
  },
  {
    id: '3',
    taskId: '2',
    senderId: '1',
    content: 'Great! I wanted to understand if you can accommodate any revisions during the design process, and what your typical turnaround time is for feedback implementation.',
    timestamp: new Date('2024-01-13T10:30:00Z'),
    isRead: true,
    messageType: 'text',
  },
  {
    id: '4',
    taskId: '2',
    senderId: '2',
    content: 'Absolutely! I always include 2 rounds of revisions in my pricing for each milestone. For minor feedback, I typically implement changes within 24-48 hours. For major revisions, it might take 2-3 days depending on the scope.',
    timestamp: new Date('2024-01-13T11:00:00Z'),
    isRead: true,
    messageType: 'text',
  },
  {
    id: '5',
    taskId: '2',
    senderId: '2',
    content: 'I\'ve also attached some examples from similar fitness app projects I\'ve worked on recently. Let me know what you think!',
    attachments: ['fitness-app-examples.pdf'],
    timestamp: new Date('2024-01-13T11:05:00Z'),
    isRead: false,
    messageType: 'file',
  },
];

export const getTaskMessages = async (taskId: string): Promise<Message[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const taskMessages = mockMessages
        .filter(message => message.taskId === taskId)
        .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
      resolve(taskMessages);
    }, 500);
  });
};

export const sendMessage = async (
  messageData: Omit<Message, 'id' | 'timestamp' | 'isRead'>
): Promise<Message> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newMessage: Message = {
        ...messageData,
        id: Date.now().toString(),
        timestamp: new Date(),
        isRead: false,
      };
      
      mockMessages.push(newMessage);
      resolve(newMessage);
    }, 500);
  });
};

export const markMessagesAsRead = async (taskId: string, userId: string): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      mockMessages.forEach(message => {
        if (message.taskId === taskId && message.senderId !== userId) {
          message.isRead = true;
        }
      });
      resolve();
    }, 300);
  });
};

export const deleteMessage = async (messageId: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const messageIndex = mockMessages.findIndex(m => m.id === messageId);
      if (messageIndex !== -1) {
        mockMessages.splice(messageIndex, 1);
        resolve();
      } else {
        reject(new Error('Message not found'));
      }
    }, 300);
  });
};

export const uploadMessageAttachment = async (file: File): Promise<string> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Mock file upload - return a URL
      const fileName = `${Date.now()}-${file.name}`;
      resolve(`/uploads/${fileName}`);
    }, 1000);
  });
};