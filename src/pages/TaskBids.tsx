// frontend/src/pages/TaskBids.tsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store";
import {
  fetchTaskBidsAsync,
  updateBidStatusAsync,
} from "../store/slices/bidsSlice";
import {
  Box,
  Typography,
  Paper,
  CircularProgress,
  Alert,
  Avatar,
  Button,
  Divider,
  Rating,
  Grid,
} from "@mui/material";
import { formatDistanceToNow } from "date-fns";
import { Briefcase, CheckCircle } from "lucide-react";
import { Bid } from "../types";

const TaskBids: React.FC = () => {
  const { id: taskId } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  // This selector now correctly receives an array
  const {
    taskBids: bids,
    isLoading,
    error,
  } = useAppSelector((state) => state.bids);
  const [acceptingBidId, setAcceptingBidId] = useState<string | null>(null);

  useEffect(() => {
    if (taskId) {
      dispatch(fetchTaskBidsAsync(taskId));
    }
  }, [dispatch, taskId]);

  const handleAcceptBid = async (bidId: string) => {
    if (!taskId) return;
    setAcceptingBidId(bidId);
    try {
      await dispatch(
        updateBidStatusAsync({ taskId, bidId, status: "accepted" })
      ).unwrap();
      navigate(`/tasks/${taskId}/milestones`);
    } catch (err: any) {
      console.error("Failed to accept bid:", err);
      setAcceptingBidId(null);
    }
  };

  if (isLoading && (!bids || bids.length === 0)) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ m: 3 }}>
        {error}
      </Alert>
    );
  }

  return (
    <Box sx={{ maxWidth: 1000, mx: "auto", p: 3 }}>
      <Typography
        variant="h4"
        component="h1"
        gutterBottom
        sx={{ fontWeight: "bold" }}
      >
        Proposals for Your Task
      </Typography>

      {/* This condition is now safe because `bids` is guaranteed to be an array */}
      {bids.length === 0 && !isLoading ? (
        <Paper sx={{ p: 4, textAlign: "center" }}>
          <Typography variant="h6">No proposals yet.</Typography>
          <Typography color="text.secondary">
            Check back soon! Freelancers are being notified about your task.
          </Typography>
        </Paper>
      ) : (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {bids.map((bid: Bid) => (
            <Paper
              key={bid.id}
              sx={{
                p: 3,
                transition: "box-shadow 0.3s",
                "&:hover": { boxShadow: 3 },
                borderRadius: 2,
              }}
            >
              <Grid container spacing={3}>
                <Grid
                  item
                  xs={12}
                  md={3}
                  sx={{
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <Avatar
                    src={bid.freelancer?.avatar}
                    sx={{ width: 80, height: 80 }}
                  />
                  <Typography sx={{ mt: 1, fontWeight: "bold" }}>
                    {bid.freelancer?.firstName} {bid.freelancer?.lastName}
                  </Typography>
                  <Rating
                    value={parseFloat(String(bid.freelancer?.rating || "0"))}
                    readOnly
                    precision={0.5}
                    sx={{ mt: 0.5 }}
                  />
                  <Typography variant="body2" color="text.secondary">
                    {bid.freelancer?.completedProjects || 0} projects completed
                  </Typography>
                </Grid>

                <Grid item xs={12} md={9}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      flexWrap: "wrap",
                    }}
                  >
                    <Box>
                      <Typography
                        variant="h5"
                        sx={{ fontWeight: "bold", color: "primary.main" }}
                      >
                        ${parseFloat(String(bid.amount)).toFixed(2)}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Proposed Timeline: {bid.proposedTimelineDays} days
                      </Typography>
                    </Box>
                    <Typography variant="caption" color="text.secondary">
                      Submitted{" "}
                      {formatDistanceToNow(new Date(bid.createdAt), {
                        addSuffix: true,
                      })}
                    </Typography>
                  </Box>
                  <Divider sx={{ my: 2 }} />
                  <Typography
                    component="div"
                    sx={{
                      whiteSpace: "pre-wrap",
                      maxHeight: 200,
                      overflow: "auto",
                      p: 1,
                      backgroundColor: "#fafafa",
                      borderRadius: 1,
                      fontSize: "0.9rem",
                    }}
                  >
                    {bid.coverLetter}
                  </Typography>

                  <Box
                    sx={{
                      mt: 2,
                      display: "flex",
                      gap: 2,
                      justifyContent: "flex-end",
                    }}
                  >
                    <Link
                      to={`/project-chat/${taskId}`}
                      className="text-blue-600 hover:underline bg-white border border-blue-600 hover:bg-blue-50 font-medium rounded px-4 py-2 flex items-center gap-1"
                    >
                      Message
                    </Link>
                    {bid.status === "pending" && (
                      <Button
                        variant="contained"
                        startIcon={
                          acceptingBidId === bid.id ? (
                            <CircularProgress size={20} color="inherit" />
                          ) : (
                            <CheckCircle />
                          )
                        }
                        onClick={() => handleAcceptBid(bid.id)}
                        disabled={!!acceptingBidId}
                      >
                        Accept & Award
                      </Button>
                    )}
                    {bid.status === "accepted" && (
                      <Alert
                        severity="success"
                        icon={<Briefcase />}
                        sx={{ alignItems: "center" }}
                      >
                        Project Awarded
                      </Alert>
                    )}
                  </Box>
                </Grid>
              </Grid>
            </Paper>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default TaskBids;
