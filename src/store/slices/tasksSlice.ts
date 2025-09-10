// frontend/src/store/slices/tasksSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as tasksAPI from '../../services/tasksAPI';
import { SearchFilters, Task } from '../../types';

interface TasksState {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  currentPage: number;
  totalPages: number;
}

const initialState: TasksState = {
  tasks: [],
  isLoading: false,
  error: null,
  currentPage: 1,
  totalPages: 1,
};

interface FetchTasksParams {
  page: number;
  filters?: SearchFilters;
}

export const fetchTasksAsync = createAsyncThunk(
  'tasks/fetchTasks',
  async ({ page, filters }: FetchTasksParams, { rejectWithValue }) => {
    try {
      const response = await tasksAPI.getTasks(page, filters);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch tasks');
    }
  }
);

export const fetchMyTasksAsync = createAsyncThunk(
  'tasks/fetchMyTasks',
  async (_, { rejectWithValue }) => {
    try {
      return await tasksAPI.getMyTasks();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch my tasks');
    }
  }
);

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasksAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTasksAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        // FIXED: Add a check to ensure payload and its properties exist before assignment
        if (action.payload && action.payload.data && action.payload.pagination) {
          state.tasks = action.payload.data;
          state.currentPage = action.payload.pagination.currentPage;
          state.totalPages = action.payload.pagination.totalPages;
        } else {
          // Handle cases where the payload might be malformed, though less likely now
          state.tasks = [];
          state.currentPage = 1;
          state.totalPages = 1;
        }
      })
      .addCase(fetchTasksAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string || 'Failed to fetch tasks';
        // Reset state on failure
        state.tasks = [];
        state.totalPages = 1;
        state.currentPage = 1;
      })
      .addCase(fetchMyTasksAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMyTasksAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchMyTasksAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string || 'Failed to fetch my tasks';
      });
  },
});

export default tasksSlice.reducer;