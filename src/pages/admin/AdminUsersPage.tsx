// src/pages/admin/AdminUsersPage.tsx
import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { Users } from 'lucide-react';

const AdminUsersPage: React.FC = () => {
  return (
    <Box sx={{ p: 3, textAlign: 'center' }}>
      <Paper sx={{ p: 6, mt: 4, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <Users size={80} color="#90A4AE" style={{ marginBottom: '20px' }} />
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
          User Management
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          Manage user accounts, roles, and verification status.
        </Typography>
        <Typography variant="body2" color="text.disabled">
          This admin page is under construction.
        </Typography>
      </Paper>
    </Box>
  );
};

export default AdminUsersPage;