// src/services/messagesAPI.ts
import { Message } from '../types';

// Mock data for demonstration - can be removed when backend is fully integrated
const mockMessages: Message[] = [
  {
    id: '1',
    conversationId: 'conv1',
    senderId: '1',
    content: 'Hi Sarah! I just reviewed your portfolio and I\'m impressed with your previous work. I have a few questions about the project timeline.',
    timestamp: new Date('2024-01-13T10:00:00Z'),
    isRead: true,
    messageType: 'text',
  },
  // ... other mock messages
];


// FIXED: Added this function to match the slice's expectation
export const getConversationMessages = async (conversationId: string): Promise<Message[]> => {

  return new Promise((resolve) => {
    setTimeout(() => {
      const conversationMessages = mockMessages
        .filter(message => message.conversationId === conversationId)
        .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
      resolve(conversationMessages);
    }, 500);
  });
};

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
  messageData: Omit<Message, 'id' | 'timestamp' | 'isRead' | 'sender'>
): Promise<Message> => {
  // This will eventually be a real API call to POST /messages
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

export const markMessagesAsRead = async (conversationId: string, userId: string): Promise<void> => {
  // This will eventually be a real API call to PATCH /conversations/:id/read
  return new Promise((resolve) => {
    setTimeout(() => {
      mockMessages.forEach(message => {
        if (message.conversationId === conversationId && message.senderId !== userId) {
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
      const fileName = `${Date.now()}-${file.name}`;
      resolve(`/uploads/${fileName}`);
    }, 1000);
  });
};