// src/components/Auth/RegisterForm.tsx
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { RootState } from '../../store';
import { AuthState, registerAsync, clearError } from '../../store/slices/authSlice'; // FIXED: Import AuthState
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
  ToggleButtonGroup,
  ToggleButton,
} from '@mui/material';
import GroupAddOutlinedIcon from '@mui/icons-material/GroupAddOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';

interface RegisterFormData {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  role: 'client' | 'freelancer';
}

const RegisterForm: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // FIXED: Explicitly type the selector's return to AuthState
  const { isLoading, error: reduxError } = useSelector((state: RootState) => state.auth as AuthState);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  // FIXED: Local error state for form-specific messages (e.g., password mismatch)
  const [localError, setLocalError] = useState<string | null>(null);


  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormData>({
    defaultValues: {
      role: 'freelancer',
    },
  });

  const watchPassword = watch('password');

  const onSubmit = async (data: RegisterFormData) => {
    setLocalError(null); // Clear local error on submit attempt
    if (data.password !== data.confirmPassword) {
      setLocalError('Passwords do not match'); // Set local error for password mismatch
      return;
    }

    try {
      const { confirmPassword, ...submitData } = data;
      await dispatch(registerAsync(submitData) as any).unwrap();
      localStorage.removeItem('token');
      navigate('/verify-email', { state: { email: data.email } });
    } catch (err: any) {
      // Redux error will be set by the slice
      console.error("Registration failed:", err);
    }
  };

  React.useEffect(() => {
    return () => {
      // FIXED: clearError is correctly imported and used
      dispatch(clearError());
    };
  }, [dispatch]);

  return (
    <Container component="main" maxWidth="sm">
      <CssBaseline />
      <Box sx={{
        marginTop: 8,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        <Avatar sx={{ m: 1, bgcolor: 'primary.light' }}>
          <GroupAddOutlinedIcon color="primary" />
        </Avatar>
        <Typography component="h1" variant="h5" sx={{ fontWeight: 700 }}>
          Create your account
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Join FreelanceHub and start your journey
        </Typography>

        <Paper elevation={0} sx={{ mt: 3, p: 3, width: '100%' }}>
          <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* FIXED: Using combined error display */}
            {(reduxError || localError) && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {reduxError || localError}
              </Alert>
            )}

            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              I want to...
            </Typography>
            <ToggleButtonGroup
              exclusive
              fullWidth
              value={watch('role')}
              onChange={(
                _event: React.MouseEvent<HTMLElement>,
                value: 'client' | 'freelancer' | null,
              ) => {
                if (value) setValue('role', value, { shouldValidate: true });
              }}
              sx={{ mb: 2 }}
            >
              <ToggleButton value="freelancer">Work as Freelancer</ToggleButton>
              <ToggleButton value="client">Hire Freelancers</ToggleButton>
            </ToggleButtonGroup>
            {errors.role && (
              <Typography variant="caption" color="error">{errors.role.message}</Typography>
            )}

            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
              <TextField
                label="First name"
                placeholder="First name"
                fullWidth
                {...register('firstName', { required: 'First name is required' })}
                error={!!errors.firstName}
                helperText={errors.firstName?.message}
              />
              <TextField
                label="Last name"
                placeholder="Last name"
                fullWidth
                {...register('lastName', { required: 'Last name is required' })}
                error={!!errors.lastName}
                helperText={errors.lastName?.message}
              />
            </Box>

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
              placeholder="Create a password"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlinedIcon fontSize="small" color="action" />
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
                  value: 8,
                  message: 'Password must be at least 8 characters',
                },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
                  message: 'Password must contain uppercase, lowercase, number, and a special character',
                },
              })}
            />

            <TextField
              label="Confirm password"
              type={showConfirmPassword ? 'text' : 'password'}
              fullWidth
              margin="normal"
              placeholder="Confirm your password"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlinedIcon fontSize="small" color="action" />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)} edge="end">
                      {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword?.message}
              {...register('confirmPassword', {
                required: 'Please confirm your password',
                validate: (value) => value === watchPassword || 'Passwords do not match',
              })}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              // FIXED: isLoading now correctly comes from Redux state
              disabled={isLoading}
              sx={{ mt: 2 }}
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? 'Creating account...' : 'Create account'}
            </Button>

            <Typography align="center" variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              Already have an account?{' '}
              <Button component={Link} to="/login" size="small">
                Sign in
              </Button>
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default RegisterForm;