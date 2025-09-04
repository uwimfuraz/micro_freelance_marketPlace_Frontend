import React from 'react';
import { useSelector } from 'react-redux';
import { 
  DollarSign, 
  Briefcase, 
  Clock, 
  Star, 
  TrendingUp,
  Users,
  Eye,
  MessageCircle,
} from 'lucide-react';
import { RootState } from '../../store';

const DashboardStats: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  const getStatsForRole = () => {
    if (user?.role === 'client') {
      return [
        {
          name: 'Total Spent',
          value: `$${user.totalSpent?.toLocaleString() || 0}`,
          icon: DollarSign,
          color: 'bg-green-500',
          change: '+12%',
          changeType: 'positive' as const,
        },
        {
          name: 'Active Projects',
          value: '3',
          icon: Briefcase,
          color: 'bg-blue-500',
          change: '+2',
          changeType: 'positive' as const,
        },
        {
          name: 'Completed Projects',
          value: user.completedProjects?.toString() || '0',
          icon: Clock,
          color: 'bg-purple-500',
          change: '+5',
          changeType: 'positive' as const,
        },
        {
          name: 'Average Rating',
          value: user.rating?.toFixed(1) || '0.0',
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
          value: `$${user.totalEarnings?.toLocaleString() || 0}`,
          icon: DollarSign,
          color: 'bg-green-500',
          change: '+18%',
          changeType: 'positive' as const,
        },
        {
          name: 'Active Projects',
          value: '2',
          icon: Briefcase,
          color: 'bg-blue-500',
          change: '+1',
          changeType: 'positive' as const,
        },
        {
          name: 'Completed Projects',
          value: user.completedProjects?.toString() || '0',
          icon: Clock,
          color: 'bg-purple-500',
          change: '+3',
          changeType: 'positive' as const,
        },
        {
          name: 'Rating',
          value: user.rating?.toFixed(1) || '0.0',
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
          value: '1,234',
          icon: Users,
          color: 'bg-blue-500',
          change: '+5%',
          changeType: 'positive' as const,
        },
        {
          name: 'Active Projects',
          value: '89',
          icon: Briefcase,
          color: 'bg-green-500',
          change: '+12%',
          changeType: 'positive' as const,
        },
        {
          name: 'Platform Revenue',
          value: '$24,567',
          icon: DollarSign,
          color: 'bg-purple-500',
          change: '+8%',
          changeType: 'positive' as const,
        },
        {
          name: 'Support Tickets',
          value: '23',
          icon: MessageCircle,
          color: 'bg-orange-500',
          change: '-15%',
          changeType: 'negative' as const,
        },
      ];
    }

    return [];
  };

  const stats = getStatsForRole();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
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