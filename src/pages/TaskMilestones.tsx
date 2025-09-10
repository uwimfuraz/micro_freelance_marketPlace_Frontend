// frontend/src/pages/TaskMilestones.tsx
import React, { useState, useEffect, ChangeEvent } from "react";
import {
  Box,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Typography,
  CircularProgress,
  Alert,
} from "@mui/material";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector, RootState } from "../store";
import {
  getMilestonesAsync,
  createMilestoneAsync,
  updateMilestoneStatusAsync,
} from "../store/slices/milestonesSlice";
import { Milestone } from "../types";
import { format } from "date-fns";
import { CheckCircle, Hourglass, Edit, ListChecks } from "lucide-react";

const TaskMilestones: React.FC = () => {
  const { id: taskId } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();

  // Select data from Redux store
  const {
    items: milestones,
    isLoading,
    error,
  } = useAppSelector((state) => state.milestones);
  const { user } = useAppSelector((state: RootState) => state.auth);

  // Local UI state
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    amount: 0,
    dueDate: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (taskId) {
      dispatch(getMilestonesAsync(taskId));
    }
  }, [dispatch, taskId]);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "amount" ? parseFloat(value) || 0 : value,
    }));
  };

  const handleAddMilestone = async () => {
    if (taskId) {
      setIsSubmitting(true);
      try {
        await dispatch(
          createMilestoneAsync({
            taskId,
            milestoneData: { ...formData, dueDate: formData.dueDate || null },
          })
        ).unwrap();
        setIsDialogOpen(false);
        setFormData({ title: "", description: "", amount: 0, dueDate: "" }); // Reset form
      } catch (err) {
        console.error("Failed to add milestone:", err);
        // You could set a local error state to show in the dialog
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleUpdateStatus = async (
    milestoneId: string,
    status: Milestone["status"]
  ) => {
    // You could add a loading state for the specific row being updated
    await dispatch(updateMilestoneStatusAsync({ milestoneId, status }));
  };

  const getStatusChip = (status: Milestone["status"]) => {
    switch (status) {
      case "approved":
      case "completed":
        return (
          <Chip
            label="Approved"
            color="success"
            size="small"
            icon={<CheckCircle size={16} />}
          />
        );
      case "in_review":
        return (
          <Chip
            label="In Review"
            color="primary"
            size="small"
            icon={<Hourglass size={16} />}
          />
        );
      case "revision_requested":
        return (
          <Chip
            label="Revision Needed"
            color="warning"
            size="small"
            icon={<Edit size={16} />}
          />
        );
      case "pending":
      default:
        return <Chip label="Pending" color="default" size="small" />;
    }
  };

  const renderContent = () => {
    if (isLoading && milestones.length === 0) {
      return (
        <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
          <CircularProgress />
        </Box>
      );
    }
    if (error) {
      return (
        <Alert severity="error" sx={{ mt: 3 }}>
          {error}
        </Alert>
      );
    }
    if (milestones.length === 0) {
      return (
        <Paper sx={{ p: 4, mt: 4, textAlign: "center" }}>
          <ListChecks size={64} className="text-gray-400 mx-auto mb-4" />
          <Typography variant="h6" color="text.secondary">
            No milestones created yet.
          </Typography>
          {user?.role === "client" && (
            <Typography variant="body2" color="text.secondary">
              Click "Add Milestone" to break down the project work.
            </Typography>
          )}
        </Paper>
      );
    }
    return (
      <TableContainer component={Paper} sx={{ mt: 3, borderRadius: 2 }}>
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>Milestone</TableCell>
              <TableCell sx={{ fontWeight: "bold" }} align="right">
                Amount
              </TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Due Date</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
              <TableCell sx={{ fontWeight: "bold" }} align="center">
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {milestones.map((milestone) => (
              <TableRow key={milestone.id} hover>
                <TableCell>
                  <Typography fontWeight="bold">{milestone.title}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {milestone.description}
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  ${parseFloat(String(milestone.amount)).toFixed(2)}
                </TableCell>
                <TableCell>
                  {milestone.dueDate
                    ? format(new Date(milestone.dueDate), "MMM d, yyyy")
                    : "N/A"}
                </TableCell>
                <TableCell>{getStatusChip(milestone.status)}</TableCell>
                <TableCell align="center">
                  {user?.role === "freelancer" &&
                    milestone.status === "pending" && (
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() =>
                          handleUpdateStatus(milestone.id, "in_review")
                        }
                      >
                        Submit for Review
                      </Button>
                    )}
                  {user?.role === "client" &&
                    milestone.status === "in_review" && (
                      <Button
                        size="small"
                        variant="contained"
                        color="success"
                        onClick={() =>
                          handleUpdateStatus(milestone.id, "approved")
                        }
                      >
                        Approve Payment
                      </Button>
                    )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    );
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography variant="h4" component="h1" sx={{ fontWeight: "bold" }}>
          Project Milestones
        </Typography>
        {user?.role === "client" && (
          <Button variant="contained" onClick={() => setIsDialogOpen(true)}>
            Add Milestone
          </Button>
        )}
      </Box>

      {renderContent()}

      <Dialog
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: "bold" }}>Add New Milestone</DialogTitle>
        <DialogContent dividers>
          <TextField
            fullWidth
            name="title"
            label="Milestone Title"
            value={formData.title}
            onChange={handleInputChange}
            margin="normal"
            autoFocus
          />
          <TextField
            fullWidth
            name="description"
            label="Description"
            value={formData.description}
            onChange={handleInputChange}
            margin="normal"
            multiline
            rows={4}
          />
          <TextField
            fullWidth
            name="amount"
            label="Amount ($)"
            type="number"
            value={formData.amount}
            onChange={handleInputChange}
            margin="normal"
          />
          <TextField
            fullWidth
            name="dueDate"
            label="Due Date"
            type="date"
            value={formData.dueDate}
            onChange={handleInputChange}
            margin="normal"
            InputLabelProps={{ shrink: true }}
          />
        </DialogContent>
        <DialogActions sx={{ p: "16px 24px" }}>
          <Button
            onClick={() => setIsDialogOpen(false)}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            onClick={handleAddMilestone}
            variant="contained"
            color="primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              "Add Milestone"
            )}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TaskMilestones;
