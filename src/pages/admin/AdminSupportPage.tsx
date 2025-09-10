// src/pages/admin/AdminSupportPage.tsx
import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { HelpCircle } from 'lucide-react';

const AdminSupportPage: React.FC = () => {
  return (
    <Box sx={{ p: 3, textAlign: 'center' }}>
      <Paper sx={{ p: 6, mt: 4, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <HelpCircle size={80} color="#90A4AE" style={{ marginBottom: '20px' }} />
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
          Support Tickets
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          Manage user support inquiries and resolve disputes.
        </Typography>
        <Typography variant="body2" color="text.disabled">
          This admin page is under construction.
        </Typography>
      </Paper>
    </Box>
  );
};

export default AdminSupportPage;