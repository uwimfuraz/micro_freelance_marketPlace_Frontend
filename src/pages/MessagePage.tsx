// src/pages/MessagesPage.tsx
import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { MessageCircle } from 'lucide-react';

const MessagesPage: React.FC = () => {
  return (
    <Box sx={{ p: 3, textAlign: 'center' }}>
      <Paper sx={{ p: 6, mt: 4, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <MessageCircle size={80} color="#90A4AE" style={{ marginBottom: '20px' }} />
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
          My Messages
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          Communicate with clients and freelancers in real-time.
        </Typography>
        <Typography variant="body2" color="text.disabled">
          This page is under construction. Real-time chat integration is coming soon!
        </Typography>
      </Paper>
    </Box>
  );
};

export default MessagesPage;