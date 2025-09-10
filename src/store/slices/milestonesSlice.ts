// frontend/src/store/slices/milestonesSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Milestone } from '../../types';
import { milestonesAPI } from '../../services/milestonesAPI';

interface MilestonesState {
  items: Milestone[];
  isLoading: boolean;
  error: string | null;
}

const initialState: MilestonesState = {
  items: [],
  isLoading: false,
  error: null,
};

// --- Async Thunks ---

export const getMilestonesAsync = createAsyncThunk(
  'milestones/getMilestones',
  async (taskId: string, { rejectWithValue }) => {
    try {
      return await milestonesAPI.getMilestones(taskId);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch milestones');
    }
  }
);

export const createMilestoneAsync = createAsyncThunk(
  'milestones/createMilestone',
  async (
    { taskId, milestoneData }: { taskId: string; milestoneData: { title: string; description: string; amount: number; dueDate: string | null; } },
    { rejectWithValue }
  ) => {
    try {
      return await milestonesAPI.createMilestone(taskId, milestoneData);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create milestone');
    }
  }
);

export const updateMilestoneStatusAsync = createAsyncThunk(
  'milestones/updateStatus',
  async ({ milestoneId, status }: { milestoneId: string; status: Milestone['status'] }, { rejectWithValue }) => {
    try {
      // Note: We use the dedicated 'updateStatus' API endpoint now
      return await milestonesAPI.updateStatus(milestoneId, status);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update milestone status');
    }
  }
);

const milestonesSlice = createSlice({
  name: 'milestones',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // GET Milestones
      .addCase(getMilestonesAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getMilestonesAsync.fulfilled, (state, action: PayloadAction<Milestone[]>) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(getMilestonesAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      
      // CREATE Milestone
      .addCase(createMilestoneAsync.pending, (state) => {
        // Optionally handle loading state for creation
      })
      .addCase(createMilestoneAsync.fulfilled, (state, action: PayloadAction<Milestone>) => {
        state.items.push(action.payload); // Add the new milestone to the list
      })
      .addCase(createMilestoneAsync.rejected, (state, action) => {
        state.error = action.payload as string; // Set error on failure
      })

      // UPDATE Milestone Status
      .addCase(updateMilestoneStatusAsync.pending, (state) => {
        // Optionally handle loading state for updates
      })
      .addCase(updateMilestoneStatusAsync.fulfilled, (state, action: PayloadAction<Milestone>) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload; // Replace the old milestone with the updated one
        }
      })
      .addCase(updateMilestoneStatusAsync.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  }
});

export default milestonesSlice.reducer;