// src/components/Dashboard/QuickActions.tsx
import React, { useEffect, useState } from 'react';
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
  Briefcase as BriefcaseIcon,
  UserCheck,
  HelpCircle
} from 'lucide-react';
import { RootState } from '../../store';
import { AuthState } from '../../store/slices/authSlice';
import { getQuickActions } from '../../services/dashboardAPI';
import { CircularProgress, Alert, Box } from '@mui/material';
import { QuickActionItem } from '../../types';

const iconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
  'post-task': Plus,
  'browse-freelancers': Users,
  'my-tasks': FileText,
  'browse-tasks': Search,
  'my-bids': FileText,
  'active-projects': BriefcaseIcon,
  'user-management': UserCheck,
  'task-management': Eye,
  'analytics': BarChart3,
  'support': HelpCircle,
  'messages': MessageCircle,
  'settings': Settings,
};


const QuickActions: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth as AuthState);
  const [actions, setActions] = useState<QuickActionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchActions = async () => {
      if (user) {
        setLoading(true);
        try {
          const fetchedActions = await getQuickActions();
          setActions(fetchedActions);
        } catch (err: any) {
          setError(err?.response?.data?.message || 'Failed to fetch quick actions.');
          console.error('Error fetching quick actions:', err);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchActions();
  }, [user]);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
  if (error) return <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>;
  if (!user) return <Alert severity="info" sx={{ mt: 2 }}>Please log in to see quick actions.</Alert>;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {actions.map((action) => {
            const IconComponent = iconMap[action.id];
            const colors = [
              { color: 'text-blue-600', bgColor: 'bg-blue-50 hover:bg-blue-100' },
              { color: 'text-green-600', bgColor: 'bg-green-50 hover:bg-green-100' },
              { color: 'text-purple-600', bgColor: 'bg-purple-50 hover:bg-purple-100' },
              { color: 'text-orange-600', bgColor: 'bg-orange-50 hover:bg-orange-100' },
            ];
            const { color, bgColor } = colors[actions.indexOf(action) % colors.length];

            return (
              <Link
                key={action.id}
                to={action.link}
                className={`${bgColor} rounded-lg p-4 transition-colors group`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`${color} flex-shrink-0`}>
                    {IconComponent && <IconComponent className="h-6 w-6" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-gray-900 group-hover:text-gray-800">
                      {action.label}
                    </h4>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default QuickActions;