// src/pages/ProjectsPage.tsx
import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { Briefcase } from 'lucide-react';

const ProjectsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3, textAlign: 'center' }}>
      <Paper sx={{ p: 6, mt: 4, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <Briefcase size={80} color="#90A4AE" style={{ marginBottom: '20px' }} />
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
          My Projects
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          Manage your active, pending, and completed projects here.
        </Typography>
        <Typography variant="body2" color="text.disabled">
          This page is under construction. Please check back soon for updates!
        </Typography>
      </Paper>
    </Box>
  );
};

export default ProjectsPage;