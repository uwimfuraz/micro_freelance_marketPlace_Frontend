// frontend/src/components/Tasks/TaskCard.tsx
import React from 'react';
import { Card, CardContent, Typography, Chip, Box, Button, CardActions, Avatar, Divider } from '@mui/material';
import { Clock, DollarSign } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Task } from '../../types';
import { formatDistanceToNow } from 'date-fns';

interface TaskCardProps {
  task: Task;
  view: 'grid' | 'list';
}

const TaskCard: React.FC<TaskCardProps> = ({ task, view }) => {
  const navigate = useNavigate();

  return (
    <Card
      sx={{
        display: 'flex',
        flexDirection: view === 'list' ? { xs: 'column', sm: 'row' } : 'column',
        height: '100%',
        transition: 'box-shadow 0.3s, transform 0.3s',
        '&:hover': {
          boxShadow: 6,
          transform: 'translateY(-4px)',
        },
        borderRadius: 3,
      }}
    >
      <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
        <Box sx={{ flexGrow: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="body2" color="primary.main" sx={{ fontWeight: 'bold' }}>
              {task.category?.name || 'General'}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Posted {formatDistanceToNow(new Date(task.createdAt), { addSuffix: true })}
            </Typography>
          </Box>
          <Typography
            variant="h6"
            component="h3"
            gutterBottom
            sx={{ fontWeight: 'bold', cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
            onClick={() => navigate(`/tasks/${task.id}`)}
          >
            {task.title}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mb: 2.5,
              display: '-webkit-box',
              WebkitLineClamp: view === 'grid' ? 3 : 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              minHeight: view === 'grid' ? '60px' : '40px',
            }}
          >
            {task.description}
          </Typography>

          <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
            {task.skills.slice(0, 4).map((skill) => (
              <Chip key={skill} label={skill} size="small" variant="outlined" />
            ))}
            {task.skills.length > 4 && (
              <Chip label={`+${task.skills.length - 4}`} size="small" />
            )}
          </Box>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <DollarSign size={16} className="text-gray-500" />
            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
              {task.budgetType === 'fixed'
                ? `$${parseFloat(String(task.budgetMin)).toFixed(0)}`
                : `$${parseFloat(String(task.budgetMin)).toFixed(0)} - $${parseFloat(String(task.budgetMax)).toFixed(0)} /hr`}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
             <Avatar src={task.client?.avatar} sx={{ width: 24, height: 24 }} />
             <Typography variant="body2" color="text.secondary">
                {task.client?.firstName}
             </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default TaskCard;