import { io, Socket } from 'socket.io-client';
import { store } from '../store'; // Import your Redux store
import { addNotification } from '../store/slices/notificationsSlice'; // Import relevant Redux action
import { addMessage } from '../store/slices/messagesSlice'; // Import relevant Redux action
import { Notification, Message } from '../types'; // Your frontend types

class SocketService {
  public socket: Socket | null = null;
  private readonly apiUrl: string;

  constructor() {
    this.apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
  }

  connect(token: string) {
    if (this.socket && this.socket.connected) {
      console.log('Socket already connected.');
      return;
    }

    this.socket = io(this.apiUrl, {
      auth: { token },
      transports: ['websocket'],
      upgrade: false, // Ensure it always tries websocket first
      // This is crucial if your frontend and backend are on different domains
      // And backend Socket.IO setup has `cors: { credentials: true }`
      withCredentials: true,
    });

    this.socket.on('connect', () => {
      console.log('Socket connected:', this.socket?.id);
    });

    this.socket.on('disconnect', () => {
      console.log('Socket disconnected');
    });

    this.socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error.message);
      // Handle authentication errors specifically
      if (error.message.includes('Authentication error')) {
        console.warn('Socket authentication failed. User might need to log in again.');
        // Optionally dispatch a logout action here
        // store.dispatch(logout());
      }
    });

    // --- Real-time Notification Listeners ---
    this.socket.on('new_notification', (notification: Notification) => {
      console.log('Received new notification:', notification);
      store.dispatch(addNotification(notification)); // Dispatch to Redux
    });

    // --- Real-time Chat Message Listeners ---
    this.socket.on('new_message', (message: Message) => {
      console.log('Received new message:', message);
      store.dispatch(addMessage(message)); // Dispatch to Redux
    });

    this.socket.on('message_error', (error: string) => {
      console.error('Chat message error from server:', error);
      // Display error to user
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  // --- Chat specific actions ---
  sendMessage(messageData: {
    receiverId?: string;
    taskId?: string;
    conversationId?: string;
    content: string;
    attachments?: string[];
  }) {
    if (!this.socket?.connected) {
      console.error('Socket not connected, cannot send message.');
      return;
    }
    this.socket.emit('send_message', messageData);
  }

  joinChatRoom(roomId: string) {
    if (!this.socket?.connected) {
      console.error('Socket not connected, cannot join room.');
      return;
    }
    this.socket.emit('join_chat_room', roomId);
  }

  leaveChatRoom(roomId: string) {
    if (!this.socket?.connected) {
      console.error('Socket not connected, cannot leave room.');
      return;
    }
    this.socket.emit('leave_chat_room', roomId);
  }
}

export const socketService = new SocketService();