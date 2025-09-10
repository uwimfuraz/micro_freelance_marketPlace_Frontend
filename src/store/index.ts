// src/store/index.ts
import { configureStore } from "@reduxjs/toolkit";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import authReducer from "./slices/authSlice"; // FIXED: Now correctly imports the default export
import milestonesReducer from "./slices/milestonesSlice";
import tasksReducer from "./slices/tasksSlice";
import bidsReducer from "./slices/bidsSlice";
import messagesReducer from "./slices/messagesSlice";
import notificationsReducer from "./slices/notificationsSlice";
import uiReducer from "./slices/uiSlice";
import conversationReducer from "./slices/conversationSlice"; // ADD THIS

export const store = configureStore({
  reducer: {
    auth: authReducer,
    milestones: milestonesReducer,
    tasks: tasksReducer,
    bids: bidsReducer,
    messages: messagesReducer,
    notifications: notificationsReducer,
    ui: uiReducer,
    conversation: conversationReducer, // ADD THIS
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
