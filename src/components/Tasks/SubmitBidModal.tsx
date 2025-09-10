import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  CircularProgress,
  Alert,
  Typography,
  Box
} from '@mui/material';
import { createBidAsync } from '../../store/slices/bidsSlice'; // Use Redux Thunk
import { useAppDispatch } from '../../store';
import { useNavigate } from 'react-router-dom';

const bidSchema = z.object({
  amount: z.number().min(1, 'Amount must be greater than 0'),
  coverLetter: z.string().min(50, 'Cover letter must be at least 50 characters').max(2000, 'Cover letter cannot exceed 2000 characters'),
  proposedTimelineDays: z.number().min(1, 'Timeline must be at least 1 day'),
});

type BidFormData = z.infer<typeof bidSchema>;

interface SubmitBidModalProps {
  open: boolean;
  onClose: () => void;
  taskId: string;
}

const SubmitBidModal: React.FC<SubmitBidModalProps> = ({ open, onClose, taskId }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [isSubmitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const { control, handleSubmit, formState: { errors }, reset } = useForm<BidFormData>({
    resolver: zodResolver(bidSchema),
    defaultValues: { amount: 0, coverLetter: '', proposedTimelineDays: 1 }
  });

  const onSubmit = async (data: BidFormData) => {
    setSubmitting(true);
    setError(null);
    try {
      await dispatch(createBidAsync({ taskId, ...data })).unwrap();
      reset();
      onClose(); // Close modal on success
      navigate('/my-bids'); // Navigate to my bids page after submission
    } catch (err: any) {
      setError(err || 'Failed to submit bid. You may have already placed a bid on this task.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle sx={{ fontWeight: 'bold', fontSize: '1.5rem' }}>Submit Your Proposal</DialogTitle>
        <DialogContent dividers>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
            This is your opportunity to stand out. Explain why you're the best fit for this project.
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <Controller
            name="amount"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Your Bid Amount ($)"
                type="number"
                fullWidth
                margin="normal"
                error={!!errors.amount}
                helperText={errors.amount?.message}
                // FIXED: Added correct type to the event parameter 'e'
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => field.onChange(parseFloat(e.target.value) || 0)}
              />
            )}
          />

          <Controller
            name="proposedTimelineDays"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Proposed Timeline (in days)"
                type="number"
                fullWidth
                margin="normal"
                error={!!errors.proposedTimelineDays}
                helperText={errors.proposedTimelineDays?.message}
                // FIXED: Added correct type to the event parameter 'e'
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => field.onChange(parseInt(e.target.value, 10) || 0)}
              />
            )}
          />

          <Controller
            name="coverLetter"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Cover Letter"
                multiline
                rows={8}
                fullWidth
                margin="normal"
                error={!!errors.coverLetter}
                helperText={errors.coverLetter?.message}
                placeholder="Introduce yourself and explain your approach to the project..."
              />
            )}
          />

        </DialogContent>
        <DialogActions sx={{ p: '16px 24px' }}>
          <Button onClick={onClose} disabled={isSubmitting}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={isSubmitting}>
            {isSubmitting ? <CircularProgress size={24} color="inherit" /> : 'Submit Bid'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default SubmitBidModal;



