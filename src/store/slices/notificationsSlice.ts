import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { Notification } from "../../types";
import * as notificationsAPI from "../../services/notificationsAPI"; // Keep for REST fallback/initial load

interface NotificationsState {
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;
  error: string | null;
}

const initialState: NotificationsState = {
  notifications: [],
  unreadCount: 0,
  isLoading: false,
  error: null,
};

// --- Existing async thunks for initial load/manual refresh (via REST) ---
export const fetchNotificationsAsync = createAsyncThunk(
  "notifications/fetchNotifications",
  async () => {
    // This should now hit your actual backend REST endpoint, not mock data
    return await notificationsAPI.getNotifications();
  }
);

export const markNotificationAsReadAsync = createAsyncThunk(
  "notifications/markAsRead",
  async (notificationId: string) => {
    // This should now hit your actual backend REST endpoint, not mock data
    return await notificationsAPI.markAsRead(notificationId);
  }
);

export const markAllAsReadAsync = createAsyncThunk(
  "notifications/markAllAsRead",
  async () => {
    // This should now hit your actual backend REST endpoint, not mock data
    return await notificationsAPI.markAllAsRead();
  }
);

const notificationsSlice = createSlice({
  name: "notifications",
  initialState,
  reducers: {
    // --- NEW: Reducer to add real-time notifications ---
    addNotification: (state, action: PayloadAction<Notification>) => {
      state.notifications.unshift(action.payload);
      // Increment the unread count
      if (!action.payload.isRead) {
        state.unreadCount += 1;
      }
    },
    /*******  507bf9c0-ad39-4712-b866-9b026d912820  *******/ removeNotification:
      (state, action: PayloadAction<string>) => {
        const index = state.notifications.findIndex(
          (n) => n.id === action.payload
        );
        if (index !== -1) {
          const notification = state.notifications[index];
          if (!notification.isRead) {
            state.unreadCount -= 1;
          }
          state.notifications.splice(index, 1);
        }
      },
    // You might also want a reducer for `markNotificationAsReadImmediately` for optimistic UI updates
    // markNotificationAsReadImmediately: (state, action: PayloadAction<string>) => {
    //   const notification = state.notifications.find(n => n.id === action.payload);
    //   if (notification && !notification.isRead) {
    //     notification.isRead = true;
    //     state.unreadCount -= 1;
    //   }
    // },
  },
   extraReducers: (builder) => {
    builder
      .addCase(fetchNotificationsAsync.pending, (state) => {
          state.isLoading = true;
      })
      .addCase(fetchNotificationsAsync.fulfilled, (state, action: PayloadAction<Notification[]>) => {
        state.notifications = action.payload;
        state.unreadCount = action.payload.filter(n => !n.isRead).length;
        state.isLoading = false;
      })
      .addCase(fetchNotificationsAsync.rejected, (state) => {
          state.isLoading = false;
      })
      .addCase(markNotificationAsReadAsync.fulfilled, (state, action: PayloadAction<Notification>) => {
        const notification = state.notifications.find(n => n.id === action.payload.id);
        if (notification && !notification.isRead) {
          notification.isRead = true;
          state.unreadCount = Math.max(0, state.unreadCount - 1); // Ensure count doesn't go below 0
        }
      })
      .addCase(markAllAsReadAsync.fulfilled, (state) => {
        state.notifications.forEach(n => n.isRead = true);
        state.unreadCount = 0;
      });
  },
});
export const { addNotification, removeNotification } =
  notificationsSlice.actions;
export default notificationsSlice.reducer;
