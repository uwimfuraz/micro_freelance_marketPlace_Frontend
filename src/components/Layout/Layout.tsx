// frontend/src/components/Layout/Layout.tsx
import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import { RootState } from '../../store';
import { AuthState, getCurrentUserAsync } from '../../store/slices/authSlice';
// Import the new action and the socket service
import { addNotification, fetchNotificationsAsync } from '../../store/slices/notificationsSlice';
import { socketService } from '../../socket';
import { Notification } from '../../types';

const Layout: React.FC = () => {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth as AuthState);

  useEffect(() => {
    if (isAuthenticated && !user) {
      dispatch(getCurrentUserAsync() as any);
    }
  }, [dispatch, isAuthenticated, user]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (isAuthenticated && token) {
      // --- REAL-TIME LOGIC ---
      // 1. Connect to the socket server
      socketService.connect(token);

      // 2. Fetch initial historical notifications once
      dispatch(fetchNotificationsAsync() as any);
      
      // 3. Set up the listener for new notifications
      socketService.on('new_notification', (notification: Notification) => {
        console.log('Received new notification:', notification);
        // Dispatch the action to add the notification to the Redux store
        dispatch(addNotification(notification));
        // You can also trigger a browser notification or a toast message here
      });

      // --- CLEANUP ---
      // This function will run when the component unmounts (e.g., on logout)
      return () => {
        console.log('Disconnecting socket...');
        socketService.disconnect();
      };
    }
  }, [dispatch, isAuthenticated]); // This effect runs only when authentication status changes

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main>
          <Outlet />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;