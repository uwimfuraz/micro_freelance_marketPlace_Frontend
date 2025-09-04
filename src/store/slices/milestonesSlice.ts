import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Milestone } from '../../types';
import * as milestonesAPI from '../../services/milestonesAPI';

interface MilestonesState {
  milestones: Milestone[];
  isLoading: boolean;
  error: string | null;
}

const initialState: MilestonesState = {
  milestones: [],
  isLoading: false,
  error: null,
};

export const fetchTaskMilestonesAsync = createAsyncThunk(
  'milestones/fetchTaskMilestones',
  async (taskId: string) => {
    return await milestonesAPI.getTaskMilestones(taskId);
  }
);

export const createMilestoneAsync = createAsyncThunk(
  'milestones/createMilestone',
  async (milestoneData: Omit<Milestone, 'id' | 'createdAt' | 'updatedAt' | 'status'>) => {
    return await milestonesAPI.createMilestone(milestoneData);
  }
);

export const updateMilestoneStatusAsync = createAsyncThunk(
  'milestones/updateMilestoneStatus',
  async ({ milestoneId, status, feedback }: { 
    milestoneId: string; 
    status: 'approved' | 'revision_requested'; 
    feedback?: string; 
  }) => {
    return await milestonesAPI.updateMilestoneStatus(milestoneId, status, feedback);
  }
);

export const submitMilestoneAsync = createAsyncThunk(
  'milestones/submitMilestone',
  async ({ milestoneId, deliverables }: { 
    milestoneId: string; 
    deliverables: string[]; 
  }) => {
    return await milestonesAPI.submitMilestone(milestoneId, deliverables);
  }
);

const milestonesSlice = createSlice({
  name: 'milestones',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTaskMilestonesAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTaskMilestonesAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.milestones = action.payload;
      })
      .addCase(fetchTaskMilestonesAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch milestones';
      })
      .addCase(createMilestoneAsync.fulfilled, (state, action) => {
        state.milestones.push(action.payload);
      })
      .addCase(updateMilestoneStatusAsync.fulfilled, (state, action) => {
        const index = state.milestones.findIndex(m => m.id === action.payload.id);
        if (index !== -1) {
          state.milestones[index] = action.payload;
        }
      })
      .addCase(submitMilestoneAsync.fulfilled, (state, action) => {
        const index = state.milestones.findIndex(m => m.id === action.payload.id);
        if (index !== -1) {
          state.milestones[index] = action.payload;
        }
      });
  },
});

export default milestonesSlice.reducer;