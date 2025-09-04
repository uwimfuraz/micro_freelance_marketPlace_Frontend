import React from 'react';
import { useSelector } from 'react-redux';
import DashboardStats from '../components/Dashboard/DashboardStats';
import RecentActivity from '../components/Dashboard/RecentActivity';
import QuickActions from '../components/Dashboard/QuickActions';
import { RootState } from '../store';

const Dashboard: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  const getWelcomeMessage = () => {
    if (user?.role === 'client') {
      return 'Find the perfect freelancers for your projects';
    }
    if (user?.role === 'freelancer') {
      return 'Discover exciting projects and grow your business';
    }
    if (user?.role === 'admin') {
      return 'Platform overview and management tools';
    }
    return 'Welcome to FreelanceHub';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="text-gray-600 mt-1">
          {getWelcomeMessage()}
        </p>
      </div>

      {/* Stats */}
      <DashboardStats />

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <div>
          <RecentActivity />
        </div>

        {/* Quick Actions */}
        <div>
          <QuickActions />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;