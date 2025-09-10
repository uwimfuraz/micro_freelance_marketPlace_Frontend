// src/pages/TaskDetails.tsx
import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
  Grid,
  Chip,
  LinearProgress,
  Avatar,
  Divider,
  Alert,
  Tooltip,
  Link as MuiLink // FIXED: Imported Link from MUI and aliased
} from '@mui/material';
import { useParams, Link } from 'react-router-dom';
import { Task } from '../types';
import { getTaskById } from '../services/tasksAPI';
import { useAppSelector } from '../store';
import SubmitBidModal from '../components/Tasks/SubmitBidModal';
import { Calendar, DollarSign, Briefcase, Info } from 'lucide-react';
import { formatDistanceToNow, format } from 'date-fns';

const TaskDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user, isAuthenticated } = useAppSelector(state => state.auth);
  const [isBidModalOpen, setBidModalOpen] = useState(false);

  useEffect(() => {
    const loadTask = async () => {
      if (!id) {
          setError("Task ID is missing.");
          setLoading(false);
          return;
      }
      try {
        setLoading(true);
        const data = await getTaskById(id);
        setTask(data);
        setError(null);
      } catch (err: any) {
        setError(err?.response?.data?.message || 'Failed to load task details. It may have been removed or is no longer available.');
        console.error('Error loading task:', err);
      } finally {
        setLoading(false);
      }
    };
    loadTask();
  }, [id]);

  if (loading) return <LinearProgress />;
  if (error) return <Alert severity="error" sx={{ m: 3 }}>{error}</Alert>;
  if (!task) return <Alert severity="info" sx={{ m: 3 }}>Task not found.</Alert>;

  const canBid = isAuthenticated && user?.role === 'freelancer' && task.status === 'open';
  const isOwner = isAuthenticated && user?.id === task.clientId;

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto', p: { xs: 1, md: 3 } }}>
      <Paper sx={{ p: { xs: 2, md: 4 }, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <Grid container spacing={4}>
          {/* Main Content */}
          <Grid item xs={12} md={8}>
            <Chip label={task.category?.name || 'General'} color="primary" sx={{ mb: 2 }} />
            <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
              {task.title}
            </Typography>
             <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Posted {formatDistanceToNow(new Date(task.createdAt), { addSuffix: true })}
            </Typography>
            <Divider sx={{ mb: 3 }} />
            <Typography variant="body1" sx={{ mt: 2, fontSize: '1.1rem', whiteSpace: 'pre-wrap' }}>
              {task.description}
            </Typography>
            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                Required Skills
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {task.skills.map(skill => (
                  <Chip key={skill} label={skill} variant="outlined" />
                ))}
              </Box>
            </Box>
          </Grid>

          {/* Sidebar Info */}
          <Grid item xs={12} md={4}>
            <Box sx={{ border: '1px solid #e0e0e0', borderRadius: 2, p: 3, position: 'sticky', top: '20px' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <DollarSign size={20} className="text-gray-500" />
                <Typography variant="h6" sx={{ ml: 1.5 }}>
                  ${task.budgetMin} - ${task.budgetMax}
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2, ml: 4 }}>
                Budget Type: {task.budgetType.charAt(0).toUpperCase() + task.budgetType.slice(1)}
              </Typography>

              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Calendar size={20} className="text-gray-500" />
                <Typography variant="body1" sx={{ ml: 1.5 }}>
                   Deadline: {format(new Date(task.deadline), 'MMMM d, yyyy')}
                </Typography>
              </Box>

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                About the Client
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Avatar src={task.client?.avatar} sx={{ width: 56, height: 56 }} />
                <Box sx={{ ml: 2 }}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    {task.client?.firstName} {task.client?.lastName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center' }}>
                     <Briefcase size={14} style={{ marginRight: '4px' }}/> {task.client?.completedProjects || 0} projects posted
                  </Typography>
                </Box>
              </Box>

              {canBid && (
                <Button
                  variant="contained"
                  color="primary"
                  fullWidth
                  sx={{ mt: 3, py: 1.5, textTransform: 'none', fontSize: '1rem' }}
                  onClick={() => setBidModalOpen(true)}
                >
                  Submit a Proposal
                </Button>
              )}
              {isOwner && (
                <Button
                    component={Link}
                    to={`/tasks/${task.id}/bids`}
                    variant="contained"
                    fullWidth
                    sx={{ mt: 3, py: 1.5 }}
                >
                    View Bids ({task.bidsCount || 0})
                </Button>
              )}
               {task.status !== 'open' && (
                  <Alert severity="info" icon={<Info />} sx={{ mt: 3 }}>
                    This task is no longer open for bidding. Current status: <strong>{task.status.replace('_', ' ')}</strong>
                  </Alert>
              )}
               {!isAuthenticated && (
                   <Alert severity="warning" sx={{ mt: 3 }}>
                       Please <MuiLink component={Link} to="/login">log in</MuiLink> or <MuiLink component={Link} to="/register">register</MuiLink> as a freelancer to submit a proposal.
                   </Alert>
               )}
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {task && (
          <SubmitBidModal
            open={isBidModalOpen}
            onClose={() => setBidModalOpen(false)}
            taskId={task.id}
          />
      )}
    </Box>
  );
};

export default TaskDetails;