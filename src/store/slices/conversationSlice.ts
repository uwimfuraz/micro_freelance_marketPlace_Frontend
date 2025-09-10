// frontend/src/store/slices/conversationSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Conversation, Message } from '../../types';
import * as conversationAPI from '../../services/conversationAPI';

interface ConversationState {
  activeConversation: Conversation | null;
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}

const initialState: ConversationState = {
  activeConversation: null,
  messages: [],
  isLoading: false,
  error: null,
};

// Thunk to get or create a conversation for a task
export const getConversationByTaskAsync = createAsyncThunk(
  'conversation/getByTask',
  async (taskId: string, { rejectWithValue }) => {
    try {
      return await conversationAPI.getConversationByTaskId(taskId);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

// Thunk to fetch message history for a conversation
export const getMessagesAsync = createAsyncThunk(
  'conversation/getMessages',
  async (conversationId: string, { rejectWithValue }) => {
    try {
      return await conversationAPI.getMessages(conversationId);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

const conversationSlice = createSlice({
  name: 'conversation',
  initialState,
  reducers: {
    // Reducer to add a new message received from WebSocket
    addMessage: (state, action: PayloadAction<Message>) => {
      // Avoid adding duplicate messages
      if (!state.messages.find(msg => msg.id === action.payload.id)) {
        state.messages.push(action.payload);
      }
    },
    // Reducer to clear chat state when leaving the page
    clearChat: (state) => {
      state.activeConversation = null;
      state.messages = [];
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Get/Create Conversation
      .addCase(getConversationByTaskAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getConversationByTaskAsync.fulfilled, (state, action: PayloadAction<Conversation>) => {
        state.isLoading = false;
        state.activeConversation = action.payload;
      })
      .addCase(getConversationByTaskAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Get Messages
      .addCase(getMessagesAsync.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getMessagesAsync.fulfilled, (state, action: PayloadAction<Message[]>) => {
        state.isLoading = false;
        state.messages = action.payload;
      })
      .addCase(getMessagesAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { addMessage, clearChat } = conversationSlice.actions;
export default conversationSlice.reducer;