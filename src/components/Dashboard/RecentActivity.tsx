import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { 
  Clock, 
  DollarSign, 
  FileText, 
  MessageCircle, 
  CheckCircle,
  ArrowRight,
} from 'lucide-react';
import { RootState } from '../../store';
import { formatDistanceToNow } from 'date-fns';

interface ActivityItem {
  id: string;
  type: 'bid' | 'message' | 'milestone' | 'payment' | 'project';
  title: string;
  description: string;
  timestamp: Date;
  link?: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const RecentActivity: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  const getActivitiesForRole = (): ActivityItem[] => {
    if (user?.role === 'client') {
      return [
        {
          id: '1',
          type: 'bid',
          title: 'New bid received',
          description: 'Sarah Wilson submitted a bid for "Build a Modern E-commerce Website"',
          timestamp: new Date('2024-01-11T09:30:00Z'),
          link: '/my-tasks/1',
          icon: FileText,
          color: 'bg-blue-100 text-blue-600',
        },
        {
          id: '2',
          type: 'milestone',
          title: 'Milestone completed',
          description: 'Wireframes & User Flow milestone has been submitted for review',
          timestamp: new Date('2024-02-08T14:20:00Z'),
          link: '/projects/2',
          icon: CheckCircle,
          color: 'bg-green-100 text-green-600',
        },
        {
          id: '3',
          type: 'message',
          title: 'New message',
          description: 'Sarah Wilson sent you a message about project requirements',
          timestamp: new Date('2024-01-13T11:05:00Z'),
          link: '/messages/2',
          icon: MessageCircle,
          color: 'bg-purple-100 text-purple-600',
        },
        {
          id: '4',
          type: 'project',
          title: 'Project started',
          description: 'Mobile App UI/UX Design project has officially started',
          timestamp: new Date('2024-01-12T16:45:00Z'),
          link: '/projects/2',
          icon: Clock,
          color: 'bg-orange-100 text-orange-600',
        },
      ];
    }

    if (user?.role === 'freelancer') {
      return [
        {
          id: '1',
          type: 'bid',
          title: 'Bid accepted',
          description: 'Your bid for "Mobile App UI/UX Design" has been accepted!',
          timestamp: new Date('2024-01-12T16:45:00Z'),
          link: '/projects/2',
          icon: CheckCircle,
          color: 'bg-green-100 text-green-600',
        },
        {
          id: '2',
          type: 'payment',
          title: 'Payment received',
          description: 'Payment of $400 has been released for completed milestone',
          timestamp: new Date('2024-02-09T10:15:00Z'),
          link: '/payments',
          icon: DollarSign,
          color: 'bg-green-100 text-green-600',
        },
        {
          id: '3',
          type: 'message',
          title: 'New message',
          description: 'John Doe responded to your questions about the project',
          timestamp: new Date('2024-01-13T10:30:00Z'),
          link: '/messages/2',
          icon: MessageCircle,
          color: 'bg-purple-100 text-purple-600',
        },
        {
          id: '4',
          type: 'project',
          title: 'New project available',
          description: 'A new web development project matching your skills is available',
          timestamp: new Date('2024-01-10T15:20:00Z'),
          link: '/browse',
          icon: FileText,
          color: 'bg-blue-100 text-blue-600',
        },
      ];
    }

    if (user?.role === 'admin') {
      return [
        {
          id: '1',
          type: 'project',
          title: 'New project posted',
          description: 'John Doe posted "Build a Modern E-commerce Website"',
          timestamp: new Date('2024-01-10T12:00:00Z'),
          link: '/admin/tasks',
          icon: FileText,
          color: 'bg-blue-100 text-blue-600',
        },
        {
          id: '2',
          type: 'bid',
          title: 'Bid dispute reported',
          description: 'A freelancer reported an issue with bid acceptance process',
          timestamp: new Date('2024-01-15T09:30:00Z'),
          link: '/admin/disputes',
          icon: Clock,
          color: 'bg-red-100 text-red-600',
        },
        {
          id: '3',
          type: 'payment',
          title: 'Payment processed',
          description: 'Platform commission of $40 processed from recent transaction',
          timestamp: new Date('2024-02-09T10:15:00Z'),
          link: '/admin/analytics',
          icon: DollarSign,
          color: 'bg-green-100 text-green-600',
        },
        {
          id: '4',
          type: 'project',
          title: 'User verification',
          description: 'New freelancer Sarah Wilson completed profile verification',
          timestamp: new Date('2024-01-05T14:20:00Z'),
          link: '/admin/users',
          icon: CheckCircle,
          color: 'bg-green-100 text-green-600',
        },
      ];
    }

    return [];
  };

  const activities = getActivitiesForRole();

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
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${activity.color}`}>
                  <activity.icon className="h-4 w-4" />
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
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentActivity;