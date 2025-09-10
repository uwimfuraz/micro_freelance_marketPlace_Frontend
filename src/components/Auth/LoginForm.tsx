// src/components/Auth/LoginForm.tsx
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { RootState } from '../../store';
import { AuthState, loginAsync, clearError } from '../../store/slices/authSlice'; // FIXED: Import AuthState
import {
  Avatar,
  Box,
  Button,
  Container,
  CssBaseline,
  Paper,
  TextField,
  Typography,
  Alert,
  InputAdornment,
  IconButton,
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LockOutlined from '@mui/icons-material/LockOutlined';

interface LoginFormData {
  email: string;
  password: string;
}

const LoginForm: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // FIXED: Explicitly type the selector's return to AuthState
  const { isLoading, error } = useSelector((state: RootState) => state.auth as AuthState);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>();

  const onSubmit = async (data: LoginFormData) => {
    try {
      await dispatch(loginAsync(data) as any).unwrap();
      navigate('/dashboard');
    } catch (err: any) {
      console.error("Login failed:", err);
    }
  };

  React.useEffect(() => {
    return () => {
      // FIXED: clearError is correctly imported and used
      dispatch(clearError());
    };
  }, [dispatch]);

  return (
    <Container component="main" maxWidth="xs">
      <CssBaseline />
      <Box sx={{
        marginTop: 8,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        <Avatar sx={{ m: 1, bgcolor: 'primary.light' }}>
          <LockOutlinedIcon color="primary" />
        </Avatar>
        <Typography component="h1" variant="h5" sx={{ fontWeight: 700 }}>
          Welcome back
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Sign in to your FreelanceHub account
        </Typography>

        <Paper elevation={0} sx={{ mt: 3, p: 3, width: '100%' }}>
          <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* FIXED: 'error' now correctly comes from Redux state */}
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <TextField
              label="Email address"
              type="email"
              fullWidth
              margin="normal"
              placeholder="Enter your email"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailOutlinedIcon fontSize="small" color="action" />
                  </InputAdornment>
                ),
              }}
              error={!!errors.email}
              helperText={errors.email?.message}
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
            />

            <TextField
              label="Password"
              type={showPassword ? 'text' : 'password'}
              fullWidth
              margin="normal"
              placeholder="Enter your password"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlined fontSize="small" color="action" />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              error={!!errors.password}
              helperText={errors.password?.message}
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters',
                },
              })}
            />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
              <Button component={Link} to="/forgot-password" size="small">
                Forgot your password?
              </Button>
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              // FIXED: isLoading now correctly comes from Redux state
              disabled={isLoading}
              sx={{ mt: 3, mb: 2 }}
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? 'Signing in...' : 'Sign in'}
            </Button>

            <Typography align="center" variant="body2" color="text.secondary">
              Don't have an account?{' '}
              <Button component={Link} to="/register" size="small">
                Sign up
              </Button>
            </Typography>

            <Paper variant="outlined" sx={{ mt: 3, p: 2, bgcolor: 'primary.50' as any }}>
              <Typography variant="subtitle2" color="primary" sx={{ mb: 1 }}>
                Demo Credentials:
              </Typography>
              <Typography variant="caption" display="block">Client: client@demo.com / demo123</Typography>
              <Typography variant="caption" display="block">Freelancer: freelancer@demo.com / demo123</Typography>
              <Typography variant="caption" display="block">Admin: admin@demo.com / demo123</Typography>
            </Paper>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default LoginForm;