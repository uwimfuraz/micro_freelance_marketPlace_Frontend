import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Bid } from '../../types';
import * as bidsAPI from '../../services/bidsAPI';

interface BidsState {
  bids: Bid[];
  myBids: Bid[];
  isLoading: boolean;
  error: string | null;
}

const initialState: BidsState = {
  bids: [],
  myBids: [],
  isLoading: false,
  error: null,
};

export const fetchTaskBidsAsync = createAsyncThunk(
  'bids/fetchTaskBids',
  async (taskId: string) => {
    return await bidsAPI.getTaskBids(taskId);
  }
);

export const createBidAsync = createAsyncThunk(
  'bids/createBid',
  async (bidData: Omit<Bid, 'id' | 'createdAt' | 'updatedAt' | 'status'>) => {
    return await bidsAPI.createBid(bidData);
  }
);

export const updateBidStatusAsync = createAsyncThunk(
  'bids/updateBidStatus',
  async ({ bidId, status }: { bidId: string; status: 'accepted' | 'rejected' }) => {
    return await bidsAPI.updateBidStatus(bidId, status);
  }
);

export const getMyBidsAsync = createAsyncThunk(
  'bids/getMyBids',
  async () => {
    return await bidsAPI.getMyBids();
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
        state.bids = action.payload;
      })
      .addCase(fetchTaskBidsAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch bids';
      })
      .addCase(createBidAsync.fulfilled, (state, action) => {
        state.bids.push(action.payload);
        state.myBids.push(action.payload);
      })
      .addCase(updateBidStatusAsync.fulfilled, (state, action) => {
        const index = state.bids.findIndex(bid => bid.id === action.payload.id);
        if (index !== -1) {
          state.bids[index] = action.payload;
        }
      })
      .addCase(getMyBidsAsync.fulfilled, (state, action) => {
        state.myBids = action.payload;
      });
  },
});

export default bidsSlice.reducer;