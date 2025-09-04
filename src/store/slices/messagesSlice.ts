import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Message } from '../../types';
import * as messagesAPI from '../../services/messagesAPI';

interface MessagesState {
  messages: { [taskId: string]: Message[] };
  isLoading: boolean;
  error: string | null;
}

const initialState: MessagesState = {
  messages: {},
  isLoading: false,
  error: null,
};

export const fetchTaskMessagesAsync = createAsyncThunk(
  'messages/fetchTaskMessages',
  async (taskId: string) => {
    const messages = await messagesAPI.getTaskMessages(taskId);
    return { taskId, messages };
  }
);

export const sendMessageAsync = createAsyncThunk(
  'messages/sendMessage',
  async (messageData: Omit<Message, 'id' | 'timestamp' | 'isRead'>) => {
    return await messagesAPI.sendMessage(messageData);
  }
);

export const markMessagesAsReadAsync = createAsyncThunk(
  'messages/markAsRead',
  async ({ taskId, userId }: { taskId: string; userId: string }) => {
    return await messagesAPI.markMessagesAsRead(taskId, userId);
  }
);

const messagesSlice = createSlice({
  name: 'messages',
  initialState,
  reducers: {
    addMessage: (state, action: PayloadAction<Message>) => {
      const taskId = action.payload.taskId;
      if (!state.messages[taskId]) {
        state.messages[taskId] = [];
      }
      state.messages[taskId].push(action.payload);
    },
    updateMessageStatus: (state, action: PayloadAction<{ taskId: string; messageId: string; isRead: boolean }>) => {
      const { taskId, messageId, isRead } = action.payload;
      if (state.messages[taskId]) {
        const message = state.messages[taskId].find(m => m.id === messageId);
        if (message) {
          message.isRead = isRead;
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTaskMessagesAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTaskMessagesAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.messages[action.payload.taskId] = action.payload.messages;
      })
      .addCase(fetchTaskMessagesAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch messages';
      })
      .addCase(sendMessageAsync.fulfilled, (state, action) => {
        const taskId = action.payload.taskId;
        if (!state.messages[taskId]) {
          state.messages[taskId] = [];
        }
        state.messages[taskId].push(action.payload);
      });
  },
});

export const { addMessage, updateMessageStatus } = messagesSlice.actions;
export default messagesSlice.reducer;