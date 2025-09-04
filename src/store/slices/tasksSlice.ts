import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Task, SearchFilters } from '../../types';
import * as tasksAPI from '../../services/tasksAPI';

interface TasksState {
  tasks: Task[];
  currentTask: Task | null;
  isLoading: boolean;
  error: string | null;
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
  };
  filters: SearchFilters;
}

const initialState: TasksState = {
  tasks: [],
  currentTask: null,
  isLoading: false,
  error: null,
  pagination: {
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
  },
  filters: {},
};

export const fetchTasksAsync = createAsyncThunk(
  'tasks/fetchTasks',
  async (params: { page?: number; filters?: SearchFilters }) => {
    return await tasksAPI.getTasks(params.page, params.filters);
  }
);

export const createTaskAsync = createAsyncThunk(
  'tasks/createTask',
  async (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'status' | 'clientId'>) => {
    return await tasksAPI.createTask(taskData);
  }
);

export const updateTaskAsync = createAsyncThunk(
  'tasks/updateTask',
  async ({ id, data }: { id: string; data: Partial<Task> }) => {
    return await tasksAPI.updateTask(id, data);
  }
);

export const getTaskByIdAsync = createAsyncThunk(
  'tasks/getTaskById',
  async (id: string) => {
    return await tasksAPI.getTaskById(id);
  }
);

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    clearCurrentTask: (state) => {
      state.currentTask = null;
    },
    setFilters: (state, action: PayloadAction<SearchFilters>) => {
      state.filters = action.payload;
    },
    clearFilters: (state) => {
      state.filters = {};
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasksAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTasksAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.tasks = action.payload.tasks;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchTasksAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch tasks';
      })
      .addCase(createTaskAsync.fulfilled, (state, action) => {
        state.tasks.unshift(action.payload);
      })
      .addCase(getTaskByIdAsync.fulfilled, (state, action) => {
        state.currentTask = action.payload;
      })
      .addCase(updateTaskAsync.fulfilled, (state, action) => {
        const index = state.tasks.findIndex(task => task.id === action.payload.id);
        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
        if (state.currentTask?.id === action.payload.id) {
          state.currentTask = action.payload;
        }
      });
  },
});

export const { clearCurrentTask, setFilters, clearFilters } = tasksSlice.actions;
export default tasksSlice.reducer;