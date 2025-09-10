// frontend/src/pages/MyTasks.tsx
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store';
import { fetchMyTasksAsync } from '../store/slices/tasksSlice';
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  Paper,
  Button,
  Chip,
  Grid,
} from '@mui/material';
import { format } from 'date-fns';
import { Briefcase, DollarSign, Calendar } from 'lucide-react';

const MyTasks: React.FC = () => {
  const dispatch = useAppDispatch();
  // The 'tasks' from the taskSlice will be populated by fetchMyTasksAsync
  const { tasks: myTasks, isLoading, error } = useAppSelector((state) => state.tasks);

  useEffect(() => {
    dispatch(fetchMyTasksAsync());
  }, [dispatch]);

  if (isLoading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
  if (error) return <Alert severity="error" sx={{ m: 3 }}>{error}</Alert>;

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
          My Posted Tasks
        </Typography>
        <Button component={Link} to="/post-task" variant="contained" color="primary">
          Post New Task
        </Button>
      </Box>

      {myTasks.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Briefcase size={64} className="text-gray-400 mx-auto mb-4" />
          <Typography variant="h6" color="text.secondary">You haven't posted any tasks yet.</Typography>
          <Typography variant="body2" color="text.secondary">Click the button above to create your first task!</Typography>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {myTasks.map((task) => (
            <Grid item xs={12} sm={6} md={4} key={task.id}>
              <Paper sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderRadius: 2 }}>
                <Box>
                  <Chip
                    label={task.status.replace('_', ' ')}
                    color={
                      task.status === 'open' ? 'info' :
                      task.status === 'in_progress' ? 'warning' :
                      task.status === 'completed' ? 'success' :
                      'error'
                    }
                    size="small"
                    sx={{ textTransform: 'capitalize', mb: 1.5, fontWeight: 'bold' }}
                  />
                  <Typography variant="h6" component="h3" sx={{ fontWeight: 'bold', mb: 1 }}>
                    {task.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, display: '-webkit-box', overflow: 'hidden', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
                    {task.description}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <DollarSign size={16} className="text-gray-500" />
                    <Typography variant="body2" color="text.secondary">
                      {/* --- FIX IS HERE --- */}
                      {/* We now access budgetType, budgetMin, and budgetMax directly from the task object */}
                      {task.budgetType === 'fixed'
                        ? `$${parseFloat(String(task.budgetMin)).toFixed(2)}`
                        : `$${parseFloat(String(task.budgetMin)).toFixed(2)} - $${parseFloat(String(task.budgetMax)).toFixed(2)}/hr`}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <Calendar size={16} className="text-gray-500" />
                    <Typography variant="body2" color="text.secondary">
                      Deadline: {format(new Date(task.deadline), 'MMM d, yyyy')}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                  <Button
                    component={Link}
                    to={`/tasks/${task.id}/bids`}
                    variant="outlined"
                    size="small"
                  >
                    View Bids
                  </Button>
                  <Button
                    component={Link}
                    to={`/tasks/${task.id}/milestones`}
                    variant="outlined"
                    size="small"
                  >
                    Milestones
                  </Button>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default MyTasks;