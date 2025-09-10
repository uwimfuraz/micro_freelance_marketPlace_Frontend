import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import LoginForm from './components/Auth/LoginForm';
import RegisterForm from './components/Auth/RegisterForm';
import VerifyEmail from './components/Auth/VerifyEmail';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';

import Dashboard from './pages/Dashboard';
import BrowseTasks from './pages/BrowseTasks';
import MyBids from './pages/MyBids';
import PostTask from './pages/PostTask';
import MyTasks from './pages/MyTasks';
import TaskBids from './pages/TaskBids';
import TaskMilestones from './pages/TaskMilestones';
import Profile from './pages/Profile';
import TaskDetails from './pages/TaskDetails';
import MilestonesManagement from './pages/MilestonesManagement';

import ProjectChat from './pages/ProjectChat'; 
import BrowseFreelancersPage from './pages/BrowseFreelancersPage';
import PaymentsPage from './pages/PaymentsPage';
import MessagesPage from './pages/MessagePage';
import SettingsPage from './pages/SettingsPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminTasksPage from './pages/admin/AdminTasksPage';
import AdminAnalyticsPage from './pages/admin/AdminAnalyticsPage';
import AdminSupportPage from './pages/admin/AdminSupportPage';

import { useDispatch, useSelector } from 'react-redux';
import { RootState } from './store';
import { AuthState, getCurrentUserAsync } from './store/slices/authSlice'; // FIXED: Import AuthState
import ActiveProjects from './pages/ActiveProjects';

// Protected Route component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // FIXED: Explicitly type the selector's return to AuthState
  const { isAuthenticated, isLoading } = useSelector((state: RootState) => state.auth as AuthState);

  if (isLoading) {
    return <div>Loading authentication...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

// Public Route component (redirects authenticated users)
const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // FIXED: Explicitly type the selector's return to AuthState
  const { isAuthenticated, isLoading } = useSelector((state: RootState) => state.auth as AuthState);

  if (isLoading) {
    return <div>Loading authentication...</div>;
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

function AppContent() {
  const dispatch = useDispatch();
  React.useEffect(() => {
    if (localStorage.getItem('token')) {
      dispatch(getCurrentUserAsync() as any);
    }
  }, [dispatch]);

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<PublicRoute><LoginForm /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><RegisterForm /></PublicRoute>} />
      <Route path="/verify-email" element={<PublicRoute><VerifyEmail /></PublicRoute>} />
      <Route path="/forgot-password" element={<PublicRoute><ForgotPassword /></PublicRoute>} />
      <Route path="/reset-password" element={<PublicRoute><ResetPassword /></PublicRoute>} />

      {/* Protected routes */}
      <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />

        {/* Task and Bid Routes */}
        <Route path="browse" element={<BrowseTasks />} />
        <Route path="tasks/:id" element={<TaskDetails />} />
        <Route path="tasks/:id/bids" element={<TaskBids />} />
        <Route path="my-bids" element={<MyBids />} />

        {/* Client Specific Routes */}
        <Route path="my-tasks" element={<MyTasks />} />
        <Route path="post-task" element={<PostTask />} />

        {/* Project Management */}
        <Route path="tasks/:id/milestones" element={<TaskMilestones />} />
        <Route path="milestones-management/:taskId" element={<MilestonesManagement />} />

        {/* Other Pages (Coming Soon or with basic implementation) */}
        <Route path="freelancers" element={<BrowseFreelancersPage />} />
        <Route path="messages" element={<MessagesPage />} />
        <Route path="payments" element={<PaymentsPage />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="projects" element={<ActiveProjects />} />
        <Route path="project-chat/:taskId" element={<ProjectChat />} />



        {/* Admin Routes */}
        <Route path="admin" element={<AdminDashboardPage />} />
        <Route path="admin/users" element={<AdminUsersPage />} />
        <Route path="admin/tasks" element={<AdminTasksPage />} />
        <Route path="admin/analytics" element={<AdminAnalyticsPage />} />
        <Route path="admin/support" element={<AdminSupportPage />} />

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </Provider>
  );
};

export default App;