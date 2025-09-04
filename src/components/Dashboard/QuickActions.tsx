import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  MessageCircle, 
  FileText, 
  Users,
  Settings,
  Eye,
  BarChart3,
} from 'lucide-react';
import { RootState } from '../../store';

interface QuickAction {
  title: string;
  description: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bgColor: string;
}

const QuickActions: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  const getActionsForRole = (): QuickAction[] => {
    if (user?.role === 'client') {
      return [
        {
          title: 'Post a Task',
          description: 'Create a new project and find the perfect freelancer',
          href: '/post-task',
          icon: Plus,
          color: 'text-blue-600',
          bgColor: 'bg-blue-50 hover:bg-blue-100',
        },
        {
          title: 'Browse Freelancers',
          description: 'Find and hire talented freelancers for your projects',
          href: '/freelancers',
          icon: Users,
          color: 'text-green-600',
          bgColor: 'bg-green-50 hover:bg-green-100',
        },
        {
          title: 'View My Tasks',
          description: 'Manage your posted tasks and track progress',
          href: '/my-tasks',
          icon: FileText,
          color: 'text-purple-600',
          bgColor: 'bg-purple-50 hover:bg-purple-100',
        },
        {
          title: 'Messages',
          description: 'Communicate with freelancers and manage conversations',
          href: '/messages',
          icon: MessageCircle,
          color: 'text-orange-600',
          bgColor: 'bg-orange-50 hover:bg-orange-100',
        },
      ];
    }

    if (user?.role === 'freelancer') {
      return [
        {
          title: 'Browse Tasks',
          description: 'Find new projects that match your skills and interests',
          href: '/browse',
          icon: Search,
          color: 'text-blue-600',
          bgColor: 'bg-blue-50 hover:bg-blue-100',
        },
        {
          title: 'My Bids',
          description: 'Track your submitted proposals and their status',
          href: '/bids',
          icon: FileText,
          color: 'text-green-600',
          bgColor: 'bg-green-50 hover:bg-green-100',
        },
        {
          title: 'Active Projects',
          description: 'Manage your ongoing work and deliver milestones',
          href: '/projects',
          icon: Settings,
          color: 'text-purple-600',
          bgColor: 'bg-purple-50 hover:bg-purple-100',
        },
        {
          title: 'Messages',
          description: 'Communicate with clients about project details',
          href: '/messages',
          icon: MessageCircle,
          color: 'text-orange-600',
          bgColor: 'bg-orange-50 hover:bg-orange-100',
        },
      ];
    }

    if (user?.role === 'admin') {
      return [
        {
          title: 'User Management',
          description: 'Manage user accounts and handle verification',
          href: '/admin/users',
          icon: Users,
          color: 'text-blue-600',
          bgColor: 'bg-blue-50 hover:bg-blue-100',
        },
        {
          title: 'Task Management',
          description: 'Monitor and moderate platform tasks',
          href: '/admin/tasks',
          icon: Eye,
          color: 'text-green-600',
          bgColor: 'bg-green-50 hover:bg-green-100',
        },
        {
          title: 'Analytics',
          description: 'View platform metrics and performance data',
          href: '/admin/analytics',
          icon: BarChart3,
          color: 'text-purple-600',
          bgColor: 'bg-purple-50 hover:bg-purple-100',
        },
        {
          title: 'Support',
          description: 'Handle user inquiries and resolve disputes',
          href: '/admin/support',
          icon: MessageCircle,
          color: 'text-orange-600',
          bgColor: 'bg-orange-50 hover:bg-orange-100',
        },
      ];
    }

    return [];
  };

  const actions = getActionsForRole();

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
      </div>
      
      <div className="p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {actions.map((action) => (
            <Link
              key={action.title}
              to={action.href}
              className={`${action.bgColor} rounded-lg p-4 transition-colors group`}
            >
              <div className="flex items-start space-x-3">
                <div className={`${action.color} flex-shrink-0`}>
                  <action.icon className="h-6 w-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 group-hover:text-gray-800">
                    {action.title}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1 group-hover:text-gray-600">
                    {action.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickActions;