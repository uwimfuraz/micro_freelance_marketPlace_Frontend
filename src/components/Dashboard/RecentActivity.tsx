import React from 'react';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  Clock,
  DollarSign,
  FileText,
  MessageCircle,
  CheckCircle,
  ArrowRight,
  Briefcase,
} from 'lucide-react';
import { RootState } from '../../store';
import { AuthState } from '../../store/slices/authSlice';
import { formatDistanceToNow } from 'date-fns';
import { getRecentActivity } from '../../services/dashboardAPI';
import { CircularProgress, Alert, Box } from '@mui/material';
import { Task } from '../../types';

interface ActivityItem {
  id: string;
  type: 'bid' | 'message' | 'milestone' | 'payment' | 'project' | 'task';
  title: string;
  description: string;
  timestamp: Date;
  link?: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const iconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
  'bid': FileText,
  'message': MessageCircle,
  'milestone': CheckCircle,
  'payment': DollarSign,
  'project': Briefcase,
  'task': FileText,
  'default': Clock,
};

const RecentActivity: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth as AuthState);
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchActivity = async () => {
      if (user) {
        setLoading(true);
        try {
          const fetchedActivity = await getRecentActivity();
          const transformedActivities: ActivityItem[] = fetchedActivity.tasks.map((task: Task) => ({
            id: task.id,
            type: 'task',
            title: `Task Update: ${task.title}`,
            description: `Status changed to ${task.status.replace('_', ' ')}.`,
            timestamp: new Date(task.updatedAt || task.createdAt),
            link: `/tasks/${task.id}`,
            icon: iconMap['task'],
            color: 'bg-blue-100 text-blue-600',
          }));

          setActivities(transformedActivities.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()).slice(0, 5));
        } catch (err: any) {
          setError(err?.response?.data?.message || 'Failed to fetch recent activity.');
          console.error('Error fetching recent activity:', err);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchActivity();
  }, [user]);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
  if (error) return <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>;
  if (!user) return <Alert severity="info" sx={{ mt: 2 }}>Please log in to see your recent activity.</Alert>;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900">Recent Activity</h3>
          <Link
            to="/activity"
            className="text-sm text-blue-600 hover:text-blue-500 flex items-center"
          >
            View all
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="p-6">
        {activities.length === 0 ? (
          <div className="text-center py-8">
            <Clock className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No recent activity</h3>
            <p className="mt-1 text-sm text-gray-500">
              Your recent activities will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {activities.map((activity) => {
              const IconComponent = iconMap[activity.type] || iconMap['default'];
              return (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${activity.color}`}>
                    <IconComponent className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-900">
                        {activity.title}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
                      </p>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      {activity.description}
                    </p>
                    {activity.link && (
                      <Link
                        to={activity.link}
                        className="text-xs text-blue-600 hover:text-blue-500 mt-1 inline-block"
                      >
                        View details →
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentActivity;