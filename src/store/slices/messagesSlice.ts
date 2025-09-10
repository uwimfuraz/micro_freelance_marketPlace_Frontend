// src/store/slices/messagesSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Message } from '../../types';
import * as messagesAPI from '../../services/messagesAPI';

interface MessagesState {
  messages: { [conversationId: string]: Message[] };
  isLoading: boolean;
  error: string | null;
}

const initialState: MessagesState = {
  messages: {},
  isLoading: false,
  error: null,
};

export const fetchConversationMessagesAsync = createAsyncThunk(
  'messages/fetchConversationMessages',
  async (conversationId: string, { rejectWithValue }) => {
    try {
      const messages = await messagesAPI.getConversationMessages(conversationId);
      return { conversationId, messages };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch messages');
    }
  }
);

export const sendMessageAsync = createAsyncThunk(
  'messages/sendMessage',
  async (messageData: Omit<Message, 'id' | 'timestamp' | 'isRead' | 'sender'>, { rejectWithValue }) => {
    try {
      const newMessage = await messagesAPI.sendMessage(messageData);
      return newMessage;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to send message');
    }
  }
);

export const markMessagesAsReadAsync = createAsyncThunk(
  'messages/markAsRead',
  async ({ conversationId, userId }: { conversationId: string; userId: string }, { rejectWithValue }) => {
    try {
      await messagesAPI.markMessagesAsRead(conversationId, userId);
      return { conversationId, userId };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to mark messages as read');
    }
  }
);

const messagesSlice = createSlice({
  name: 'messages',
  initialState,
  reducers: {
    addMessage: (state, action: PayloadAction<Message>) => {
      const conversationId = action.payload.conversationId;
      if (conversationId) {
        if (!state.messages[conversationId]) {
          state.messages[conversationId] = [];
        }
        state.messages[conversationId].push(action.payload);
      }
    },
    updateMessageStatus: (state, action: PayloadAction<{ conversationId: string; messageId: string; isRead: boolean }>) => {
      const { conversationId, messageId, isRead } = action.payload;
      if (state.messages[conversationId]) {
        const message = state.messages[conversationId].find(m => m.id === messageId);
        if (message) {
          message.isRead = isRead;
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchConversationMessagesAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchConversationMessagesAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.messages[action.payload.conversationId] = action.payload.messages;
      })
      .addCase(fetchConversationMessagesAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string || 'Failed to fetch messages';
      })
      .addCase(sendMessageAsync.fulfilled, (state, action) => {
        const conversationId = action.payload.conversationId;
        if (conversationId) {
          if (!state.messages[conversationId]) {
            state.messages[conversationId] = [];
          }
          state.messages[conversationId].push(action.payload);
        }
      });
  },
});

export const { addMessage, updateMessageStatus } = messagesSlice.actions;
export default messagesSlice.reducer;