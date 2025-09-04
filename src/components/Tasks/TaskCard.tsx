import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  DollarSign, 
  Eye, 
  FileText, 
  Clock,
  MapPin,
  Star,
} from 'lucide-react';
import { Task } from '../../types';
import { formatDistanceToNow, format } from 'date-fns';

interface Props {
  task: Task;
  showActions?: boolean;
}

const TaskCard: React.FC<Props> = ({ task, showActions = true }) => {
  const getCategoryColor = (category: string) => {
    const colors = {
      web_development: 'bg-blue-100 text-blue-800',
      mobile_development: 'bg-green-100 text-green-800',
      design: 'bg-purple-100 text-purple-800',
      writing: 'bg-yellow-100 text-yellow-800',
      marketing: 'bg-pink-100 text-pink-800',
      data_entry: 'bg-gray-100 text-gray-800',
      virtual_assistant: 'bg-indigo-100 text-indigo-800',
      translation: 'bg-teal-100 text-teal-800',
      video_editing: 'bg-red-100 text-red-800',
      other: 'bg-gray-100 text-gray-800',
    };
    return colors[category as keyof typeof colors] || colors.other;
  };

  const getCategoryLabel = (category: string) => {
    const labels = {
      web_development: 'Web Development',
      mobile_development: 'Mobile Development',
      design: 'Design',
      writing: 'Writing',
      marketing: 'Marketing',
      data_entry: 'Data Entry',
      virtual_assistant: 'Virtual Assistant',
      translation: 'Translation',
      video_editing: 'Video Editing',
      other: 'Other',
    };
    return labels[category as keyof typeof labels] || 'Other';
  };

  const getStatusColor = (status: string) => {
    const colors = {
      open: 'bg-green-100 text-green-800',
      in_progress: 'bg-yellow-100 text-yellow-800',
      completed: 'bg-gray-100 text-gray-800',
      cancelled: 'bg-red-100 text-red-800',
    };
    return colors[status as keyof typeof colors] || colors.open;
  };

  const getStatusLabel = (status: string) => {
    const labels = {
      open: 'Open',
      in_progress: 'In Progress',
      completed: 'Completed',
      cancelled: 'Cancelled',
    };
    return labels[status as keyof typeof labels] || 'Open';
  };

  const isUrgent = () => {
    const daysUntilDeadline = (task.deadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24);
    return daysUntilDeadline <= 7;
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow duration-200">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(task.category)}`}>
              {getCategoryLabel(task.category)}
            </span>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
              {getStatusLabel(task.status)}
            </span>
            {isUrgent() && task.status === 'open' && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                Urgent
              </span>
            )}
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <Eye className="h-4 w-4 mr-1" />
            {task.viewsCount || 0}
          </div>
        </div>

        {/* Title and Description */}
        <Link to={`/tasks/${task.id}`} className="group">
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
            {task.title}
          </h3>
        </Link>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {task.description}
        </p>

        {/* Skills */}
        {task.skills && task.skills.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {task.skills.slice(0, 4).map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700"
              >
                {skill}
              </span>
            ))}
            {task.skills.length > 4 && (
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700">
                +{task.skills.length - 4} more
              </span>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <DollarSign className="h-4 w-4 mr-1" />
              <span className="font-medium text-gray-900">
                ${task.budget.min.toLocaleString()} - ${task.budget.max.toLocaleString()}
              </span>
              <span className="ml-1">
                {task.budget.type === 'fixed' ? 'Fixed' : '/hr'}
              </span>
            </div>
            
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              <span className={isUrgent() ? 'text-red-600 font-medium' : ''}>
                {format(task.deadline, 'MMM d, yyyy')}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {task.bidsCount !== undefined && (
              <div className="flex items-center">
                <FileText className="h-4 w-4 mr-1" />
                <span>{task.bidsCount} bids</span>
              </div>
            )}
            
            <span className="text-xs">
              {formatDistanceToNow(task.createdAt, { addSuffix: true })}
            </span>
          </div>
        </div>

        {/* Actions */}
        {showActions && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <Link
                to={`/tasks/${task.id}`}
                className="text-blue-600 hover:text-blue-500 text-sm font-medium"
              >
                View Details
              </Link>
              
              {task.status === 'open' && (
                <Link
                  to={`/tasks/${task.id}/bid`}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  Submit Bid
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;