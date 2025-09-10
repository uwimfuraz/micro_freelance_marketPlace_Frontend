// src/components/Auth/VerifyEmail.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Container, Paper, Box, Typography, TextField, Button, Alert, CircularProgress } from '@mui/material';
import { CheckCircleOutline, ErrorOutline } from '@mui/icons-material';
import * as authAPI from '../../services/authAPI';

export default function VerifyEmail() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState<string>((location.state as { email?: string })?.email || '');
  const [code, setCode] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isVerifying, setVerifying] = useState(false);
  const [isResending, setResending] = useState(false);

  useEffect(() => {
    if (!email) {
      setError("No email address provided. Please register first or enter your email below.");
    }
  }, [email]);

  const onVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || code.length !== 6) {
        setError("Please enter a valid email and a 6-digit code.");
        return;
    }
    setError(null);
    setMessage(null);
    setVerifying(true);
    try {
      await authAPI.verifyEmail({ email, code });
      setMessage('Success! Your email has been verified. Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Verification failed. The code may be invalid or expired.');
    } finally {
      setVerifying(false);
    }
  };

  const onResend = async () => {
    if (!email) {
        setError("Please enter your email address to resend the code.");
        return;
    }
    setError(null);
    setMessage(null);
    setResending(true);
    try {
      await authAPI.resendVerification({ email });
      setMessage('A new verification code has been sent to your email.');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to resend code. Please try again later.');
    } finally {
        setResending(false);
    }
  };

  return (
    <Container component="main" maxWidth="sm">
      <Box sx={{ my: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Paper sx={{ p: 4, width: '100%' }}>
          <Typography variant="h4" component="h1" gutterBottom sx={{ textAlign: 'center', fontWeight: 'bold' }}>
            Verify Your Email
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3, textAlign: 'center' }}>
            We've sent a 6-digit code to <strong>{email || 'your email'}</strong>. Please enter it below to activate your account.
          </Typography>

          {error && <Alert severity="error" icon={<ErrorOutline />} sx={{ mb: 2 }}>{error}</Alert>}
          {message && <Alert severity="success" icon={<CheckCircleOutline />} sx={{ mb: 2 }}>{message}</Alert>}

          <Box component="form" onSubmit={onVerify} noValidate>
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Email Address"
              name="email"
              autoComplete="email"
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              disabled={isVerifying || isResending}
              autoFocus
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="code"
              label="Verification Code"
              id="code"
              value={code}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCode(e.target.value)}
              disabled={isVerifying || isResending}
              inputProps={{ maxLength: 6 }}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={isVerifying || !code || code.length < 6}
              sx={{ mt: 3, mb: 2, py: 1.5 }}
            >
              {isVerifying ? <CircularProgress size={24} color="inherit" /> : 'Verify Account'}
            </Button>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2">
                    Didn't receive a code?
                </Typography>
                <Button onClick={onResend} disabled={isResending || isVerifying}>
                    {isResending ? <CircularProgress size={20} /> : 'Resend Code'}
                </Button>
            </Box>
            <Box sx={{ textAlign: 'center', mt: 2 }}>
                 <Button component={Link} to="/login" size="small">
                    Back to Login
                </Button>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}