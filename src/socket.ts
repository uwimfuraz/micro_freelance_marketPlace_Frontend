// frontend/src/socket.ts
import { io, Socket } from 'socket.io-client';

// Get the backend URL from environment variables
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001';

class SocketService {
  public socket: Socket | null = null;

  connect(token: string) {
    this.socket = io(SOCKET_URL, {
      auth: {
        token: token,
      },
    });

    this.socket.on('connect', () => {
      console.log('Socket connected:', this.socket?.id);
    });

    this.socket.on('disconnect', () => {
      console.log('Socket disconnected.');
    });

    this.socket.on('connect_error', (err) => {
        console.error('Socket connection error:', err.message);
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  // Generic listener
  on(eventName: string, handler: (data: any) => void) {
    if (this.socket) {
      this.socket.on(eventName, handler);
    }
  }

  // Generic emitter
  emit(eventName: string, data: any) {
    if (this.socket) {
      this.socket.emit(eventName, data);
    }
  }
}

// Export a singleton instance
export const socketService = new SocketService();