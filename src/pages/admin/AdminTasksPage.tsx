// src/pages/admin/AdminTasksPage.tsx
import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { Eye } from 'lucide-react';

const AdminTasksPage: React.FC = () => {
  return (
    <Box sx={{ p: 3, textAlign: 'center' }}>
      <Paper sx={{ p: 6, mt: 4, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <Eye size={80} color="#90A4AE" style={{ marginBottom: '20px' }} />
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
          Task Management
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          Monitor, edit, or remove tasks posted on the platform.
        </Typography>
        <Typography variant="body2" color="text.disabled">
          This admin page is under construction.
        </Typography>
      </Paper>
    </Box>
  );
};

export default AdminTasksPage;