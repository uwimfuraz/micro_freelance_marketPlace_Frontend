import React from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { store } from './store';
import Layout from './components/Layout/Layout';
import LoginForm from './components/Auth/LoginForm';
import RegisterForm from './components/Auth/RegisterForm';
import Dashboard from './pages/Dashboard';
import BrowseTasks from './pages/BrowseTasks';
import { useSelector } from 'react-redux';
import { RootState } from './store';

// Protected Route component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

// Public Route component (redirects authenticated users)
const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return <>{children}</>;
};

function AppContent() {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={
          <PublicRoute>
            <LoginForm />
          </PublicRoute>
        } />
        <Route path="/register" element={
          <PublicRoute>
            <RegisterForm />
          </PublicRoute>
        } />
        
        {/* Protected routes */}
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="browse" element={<BrowseTasks />} />
          <Route path="my-tasks" element={<div>My Tasks - Coming Soon</div>} />
          <Route path="bids" element={<div>My Bids - Coming Soon</div>} />
          <Route path="projects" element={<div>Projects - Coming Soon</div>} />
          <Route path="freelancers" element={<div>Browse Freelancers - Coming Soon</div>} />
          <Route path="post-task" element={<div>Post Task - Coming Soon</div>} />
          <Route path="messages" element={<div>Messages - Coming Soon</div>} />
          <Route path="payments" element={<div>Payments - Coming Soon</div>} />
          <Route path="profile" element={<div>Profile - Coming Soon</div>} />
          <Route path="settings" element={<div>Settings - Coming Soon</div>} />
          <Route path="admin/*" element={<div>Admin Panel - Coming Soon</div>} />
          <Route path="tasks/:id" element={<div>Task Details - Coming Soon</div>} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </Router>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;