// frontend/src/pages/MyBids.tsx
import React, { useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store';
import { getMyBidsAsync } from '../store/slices/bidsSlice';
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Link,
  Button,
} from '@mui/material';
import { format } from 'date-fns';
import { FileText, Search } from 'lucide-react';

const MyBids: React.FC = () => {
  const dispatch = useAppDispatch();
  // Select the relevant state from the bids slice
  const { myBids, isLoading, error } = useAppSelector((state) => state.bids);

  // Fetch the bids once when the component mounts
  useEffect(() => {
    dispatch(getMyBidsAsync());
  }, [dispatch]);

  const getStatusChip = (status: 'pending' | 'accepted' | 'rejected') => {
    switch (status) {
      case 'accepted':
        return <Chip label="Accepted" color="success" size="small" />;
      case 'rejected':
        return <Chip label="Rejected" color="error" size="small" />;
      case 'pending':
      default:
        return <Chip label="Pending" color="warning" size="small" />;
    }
  };

  // ENHANCEMENT: Main content renderer to handle all states
  const renderContent = () => {
    if (isLoading) {
      return (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      );
    }

    if (error) {
      return <Alert severity="error" sx={{ mt: 3 }}>{error}</Alert>;
    }

    if (myBids.length === 0) {
      return (
        <Paper sx={{ p: 4, mt: 4, textAlign: 'center' }}>
          <FileText size={64} className="text-gray-400 mx-auto mb-4" />
          <Typography variant="h6" color="text.secondary">
            You haven't placed any bids yet.
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Start browsing available tasks to find your next project!
          </Typography>
          <Button
            component={RouterLink}
            to="/browse"
            variant="contained"
            startIcon={<Search />}
          >
            Browse Tasks
          </Button>
        </Paper>
      );
    }

    return (
      <TableContainer component={Paper} sx={{ mt: 3, borderRadius: 2 }}>
        <Table sx={{ minWidth: 650 }} aria-label="my bids table">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>Task Title</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }} align="right">Your Bid</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Timeline</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Date Submitted</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {myBids.map((bid) => (
              <TableRow
                key={bid.id}
                hover
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  <Link component={RouterLink} to={`/tasks/${bid.task!.id}`} sx={{ fontWeight: 'medium' }}>
                    {bid.task?.title || 'Task not found'}
                  </Link>
                </TableCell>
                <TableCell align="right">${parseFloat(String(bid.amount)).toFixed(2)}</TableCell>
                <TableCell>{bid.proposedTimelineDays} days</TableCell>
                <TableCell>
                  {getStatusChip(bid.status)}
                </TableCell>
                <TableCell>{format(new Date(bid.createdAt), 'MMM d, yyyy')}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    );
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
        My Bids
      </Typography>
      <Typography variant="subtitle1" color="text.secondary">
        Track the status of all your submitted proposals.
      </Typography>
      {renderContent()}
    </Box>
  );
};

export default MyBids;