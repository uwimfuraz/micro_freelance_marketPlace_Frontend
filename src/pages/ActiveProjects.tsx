// frontend/src/pages/ActiveProjects.tsx
import React, { useEffect } from "react";
import { Link as RouterLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store";
import { fetchMyTasksAsync } from "../store/slices/tasksSlice";
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  Paper,
  Button,
  Chip,
  Grid,
  Avatar,
  Divider,
} from "@mui/material";
import { Briefcase, ListChecks, DollarSign } from "lucide-react";

const ActiveProjects: React.FC = () => {
  const dispatch = useAppDispatch();
  // We reuse the 'tasks' state, which will now hold the freelancer's projects
  const {
    tasks: projects,
    isLoading,
    error,
  } = useAppSelector((state) => state.tasks);

  useEffect(() => {
    // This thunk calls the `/tasks/my` endpoint
    dispatch(fetchMyTasksAsync());
  }, [dispatch]);

  if (isLoading && projects.length === 0) {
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
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold" }}>
        My Active Projects
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 3 }}>
        Manage your ongoing work, submit milestones, and communicate with
        clients.
      </Typography>

      {projects.length === 0 && !isLoading ? (
        <Paper sx={{ p: 4, mt: 4, textAlign: "center" }}>
          <Briefcase size={64} className="text-gray-400 mx-auto mb-4" />
          <Typography variant="h6" color="text.secondary">
            You have no active projects.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Once a client accepts your bid, the project will appear here.
          </Typography>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {projects.map((project) => (
            <Grid item xs={12} md={6} lg={4} key={project.id}>
              <Paper
                sx={{
                  p: 3,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: 2,
                }}
              >
                <Box sx={{ flexGrow: 1 }}>
                  <Chip
                    label={project.status.replace("_", " ")}
                    color={
                      project.status === "in_progress" ? "warning" : "success"
                    }
                    size="small"
                    sx={{
                      textTransform: "capitalize",
                      mb: 1.5,
                      fontWeight: "bold",
                    }}
                  />
                  <Typography
                    variant="h6"
                    component="h3"
                    sx={{ fontWeight: "bold", mb: 2 }}
                  >
                    {project.title}
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                      mb: 2,
                    }}
                  >
                    <Avatar
                      src={project.client?.avatar}
                      sx={{ width: 32, height: 32 }}
                    />
                    <Typography variant="body2" color="text.secondary">
                      Client: {project.client?.firstName}{" "}
                      {project.client?.lastName}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      mb: 1,
                    }}
                  >
                    <DollarSign size={16} className="text-gray-500" />
                    <Typography variant="body2" color="text.secondary">
                      ${parseFloat(String(project.budgetMin)).toFixed(2)} - $
                      {parseFloat(String(project.budgetMax)).toFixed(2)}
                    </Typography>
                  </Box>
                </Box>
                <Divider sx={{ my: 2 }} />
                <Box
                  sx={{ display: "flex", gap: 1, justifyContent: "flex-end" }}
                >
                  <Button
                    component={RouterLink}
    to={`/project-chat/${project.id}`} 
                    variant="outlined"
                    size="small"
                  >
                    Message Client
                  </Button>
                  {/* THIS IS THE CRUCIAL LINK */}
                  <Button
                    component={RouterLink}
                    to={`/tasks/${project.id}/milestones`}
                    variant="contained"
                    size="small"
                    startIcon={<ListChecks size={16} />}
                  >
                    Manage Milestones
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

export default ActiveProjects;
