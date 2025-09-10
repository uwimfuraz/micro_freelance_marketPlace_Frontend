// src/pages/admin/AdminAnalyticsPage.tsx
import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { BarChart3 } from 'lucide-react';

const AdminAnalyticsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3, textAlign: 'center' }}>
      <Paper sx={{ p: 6, mt: 4, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <BarChart3 size={80} color="#90A4AE" style={{ marginBottom: '20px' }} />
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
          Platform Analytics
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          View key performance indicators and platform usage statistics.
        </Typography>
        <Typography variant="body2" color="text.disabled">
          This admin page is under construction.
        </Typography>
      </Paper>
    </Box>
  );
};

export default AdminAnalyticsPage;