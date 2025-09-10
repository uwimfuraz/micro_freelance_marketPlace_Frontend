// src/store/slices/bidsSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Bid } from '../../types';
import * as bidsAPI from '../../services/bidsAPI';
import * as tasksAPI from '../../services/tasksAPI';

interface BidsState {
  taskBids: Bid[];
  myBids: Bid[];
  isLoading: boolean;
  error: string | null;
}

const initialState: BidsState = {
  taskBids: [],
  myBids: [],
  isLoading: false,
  error: null,
};
export const fetchTaskBidsAsync = createAsyncThunk(
  'bids/fetchTaskBids',
  async (taskId: string, { rejectWithValue }) => {
    try {
      const response = await tasksAPI.getTaskBids(taskId);
      return response; // response is { bids: Bid[] }
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch task bids');
    }
  }
);
export const createBidAsync = createAsyncThunk(
  'bids/createBid',
  async (bidData: { taskId: string; amount: number; coverLetter: string; proposedTimelineDays: number }, { rejectWithValue }) => {
    try {
      const createdBid = await tasksAPI.submitBid(bidData.taskId, bidData);
      return createdBid;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to submit bid');
    }
  }
);

export const updateBidStatusAsync = createAsyncThunk(
  'bids/updateBidStatus',
  async ({ taskId, bidId, status }: { taskId: string; bidId: string; status: 'accepted' | 'rejected' }, { rejectWithValue }) => {
    try {
      if (status === 'accepted') {
        await tasksAPI.acceptBid(taskId, bidId);
        return { bidId, status };
      }
      throw new Error('Bid rejection not implemented via this thunk.');
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update bid status');
    }
  }
);

export const getMyBidsAsync = createAsyncThunk(
  'bids/getMyBids',
  async (_, { rejectWithValue }) => {
    try {
      const myBids = await bidsAPI.getMyBids();
      return myBids;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch my bids');
    }
  }
);

const bidsSlice = createSlice({
  name: 'bids',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTaskBidsAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
       .addCase(fetchTaskBidsAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.taskBids = action.payload.bids;
      })
      .addCase(fetchTaskBidsAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string || 'Failed to fetch bids';
      })
      .addCase(createBidAsync.fulfilled, (state, action) => {
        state.myBids.push(action.payload);
      })
      .addCase(updateBidStatusAsync.fulfilled, (state, action) => {
        const { bidId, status } = action.payload;
        const taskBidIndex = state.taskBids.findIndex(bid => bid.id === bidId);
        if (taskBidIndex !== -1) {
          state.taskBids[taskBidIndex].status = status;
        }
        const myBidIndex = state.myBids.findIndex(bid => bid.id === bidId);
        if (myBidIndex !== -1) {
          state.myBids[myBidIndex].status = status;
        }
      })
      .addCase(getMyBidsAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getMyBidsAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.myBids = action.payload;
      })
      .addCase(getMyBidsAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string || 'Failed to fetch my bids';
      });
  },
});

export default bidsSlice.reducer;