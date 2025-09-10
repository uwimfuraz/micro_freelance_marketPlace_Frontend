// src/components/Dashboard/DashboardStats.tsx
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import {
  DollarSign,
  Briefcase,
  Clock,
  Star,
  Users,
  MessageCircle,
} from 'lucide-react';
import { RootState } from '../../store';
import { getDashboardStats } from '../../services/dashboardAPI';
import { CircularProgress, Alert, Box, Typography } from '@mui/material';
import { DashboardStats as DashboardStatsType } from '../../types'; // Import the type

const DashboardStats: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const [stats, setStats] = useState<DashboardStatsType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      if (user) {
        setLoading(true);
        try {
          // This API call assumes a generic endpoint for all roles which figures out context based on token
          const fetchedStats = await getDashboardStats();
          setStats(fetchedStats);
        } catch (err: any) {
          setError(err?.response?.data?.message || 'Failed to fetch dashboard stats.');
          console.error('Error fetching dashboard stats:', err);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchStats();
  }, [user]);

  const getStatsData = () => {
    if (!stats) return [];

    if (user?.role === 'client') {
      return [
        {
          name: 'Total Spent',
          value: `$${stats.totalSpent?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}`,
          icon: DollarSign,
          color: 'bg-green-500',
          change: '+12%', // This would come from real data
          changeType: 'positive' as const,
        },
        {
          name: 'Active Projects',
          value: stats.activeTasks?.toString() || '0',
          icon: Briefcase,
          color: 'bg-blue-500',
          change: '+2',
          changeType: 'positive' as const,
        },
        {
          name: 'Completed Projects',
          value: stats.completedTasks?.toString() || '0',
          icon: Clock,
          color: 'bg-purple-500',
          change: '+5',
          changeType: 'positive' as const,
        },
        {
          name: 'Average Rating',
          value: stats.rating?.toFixed(1) || '0.0',
          icon: Star,
          color: 'bg-yellow-500',
          change: '+0.2',
          changeType: 'positive' as const,
        },
      ];
    }

    if (user?.role === 'freelancer') {
      return [
        {
          name: 'Total Earnings',
          value: `$${stats.totalEarnings?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}`,
          icon: DollarSign,
          color: 'bg-green-500',
          change: '+18%',
          changeType: 'positive' as const,
        },
        {
          name: 'Active Projects',
          value: stats.activeTasks?.toString() || '0',
          icon: Briefcase,
          color: 'bg-blue-500',
          change: '+1',
          changeType: 'positive' as const,
        },
        {
          name: 'Completed Projects',
          value: stats.completedTasks?.toString() || '0',
          icon: Clock,
          color: 'bg-purple-500',
          change: '+3',
          changeType: 'positive' as const,
        },
        {
          name: 'Rating',
          value: stats.rating?.toFixed(1) || '0.0',
          icon: Star,
          color: 'bg-yellow-500',
          change: '+0.1',
          changeType: 'positive' as const,
        },
      ];
    }

    if (user?.role === 'admin') {
      return [
        {
          name: 'Total Users',
          value: stats.totalTasks?.toString() || '0', // Using totalTasks as a placeholder for total users
          icon: Users,
          color: 'bg-blue-500',
          change: '+5%',
          changeType: 'positive' as const,
        },
        {
          name: 'Active Projects',
          value: stats.activeTasks?.toString() || '0',
          icon: Briefcase,
          color: 'bg-green-500',
          change: '+12%',
          changeType: 'positive' as const,
        },
        {
          name: 'Platform Revenue',
          value: `$${stats.totalEarnings?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}`, // Using totalEarnings as placeholder for platform revenue
          icon: DollarSign,
          color: 'bg-purple-500',
          change: '+8%',
          changeType: 'positive' as const,
        },
        {
          name: 'Support Tickets',
          value: '23', // Placeholder
          icon: MessageCircle,
          color: 'bg-orange-500',
          change: '-15%',
          changeType: 'negative' as const,
        },
      ];
    }

    return [];
  };

  const dashboardItems = getStatsData();

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
  if (error) return <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>;
  if (!user) return <Alert severity="info" sx={{ mt: 2 }}>Please log in to see your dashboard stats.</Alert>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {dashboardItems.map((stat) => (
        <div key={stat.name} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className={`${stat.color} rounded-lg p-3`}>
              <stat.icon className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4 flex-1">
              <p className="text-sm font-medium text-gray-500">{stat.name}</p>
              <div className="flex items-center">
                <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                {stat.change && (
                  <span
                    className={`ml-2 text-sm font-medium ${
                      stat.changeType === 'positive'
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}
                  >
                    {stat.change}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;