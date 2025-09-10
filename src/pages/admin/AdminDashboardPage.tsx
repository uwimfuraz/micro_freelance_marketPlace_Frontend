// src/pages/admin/AdminDashboardPage.tsx
import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { Gauge } from 'lucide-react';

const AdminDashboardPage: React.FC = () => {
  return (
    <Box sx={{ p: 3, textAlign: 'center' }}>
      <Paper sx={{ p: 6, mt: 4, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <Gauge size={80} color="#90A4AE" style={{ marginBottom: '20px' }} />
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
          Admin Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          Overview of platform activities and quick access to admin tools.
        </Typography>
        <Typography variant="body2" color="text.disabled">
          This admin page is under construction.
        </Typography>
      </Paper>
    </Box>
  );
};

export default AdminDashboardPage;