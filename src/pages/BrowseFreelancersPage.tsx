// frontend/src/pages/BrowseFreelancersPage.tsx
import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Typography,
  Grid,
  CircularProgress,
  Alert,
  TextField,
  InputAdornment,
  Paper,
  Slider,
  Pagination,
} from '@mui/material';
import { Search, Users } from 'lucide-react';
import { User } from '../types';
import { getFreelancers } from '../services/freelancersAPI';
import FreelancerCard from '../components/Freelancers/FreelancerCard';

// A simple debounce hook
const useDebounce = (value: string, delay: number) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);
  return debouncedValue;
};

const BrowseFreelancersPage: React.FC = () => {
  const [freelancers, setFreelancers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [minRating, setMinRating] = useState<number>(0);
  const [skills, setSkills] = useState(''); // Simple text input for skills

  // Pagination State
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const fetchFreelancers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {
        page,
        search: debouncedSearchTerm,
        minRating: minRating > 0 ? minRating : undefined,
        skills: skills ? skills.split(',').map(s => s.trim()) : undefined,
      };
      const response = await getFreelancers(params);
      setFreelancers(response.data);
      setTotalPages(response.pagination.totalPages);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to fetch freelancers.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearchTerm, minRating, skills]);

  useEffect(() => {
    fetchFreelancers();
  }, [fetchFreelancers]);
  
  // Reset page to 1 when filters change
  useEffect(() => {
    setPage(1);
  }, [debouncedSearchTerm, minRating, skills]);

  return (
    <Box sx={{ p: 3, maxWidth: '1400px', mx: 'auto' }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
        Find Top Freelancers
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 3 }}>
        Search our marketplace for the perfect talent to bring your project to life.
      </Typography>

      <Paper sx={{ p: 2, mb: 4, display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
        <TextField
          label="Search by Name or Bio"
          variant="outlined"
          size="small"
          value={searchTerm}
          onChange={(e: any) => setSearchTerm(e.target.value)}
          InputProps={{ startAdornment: <InputAdornment position="start"><Search size={18} /></InputAdornment> }}
          sx={{ flex: '2 1 300px' }}
        />
        <TextField
          label="Filter by Skills (comma-separated)"
          variant="outlined"
          size="small"
          value={skills}
          onChange={(e: any) => setSkills(e.target.value)}
          placeholder="e.g., React, Node.js"
          sx={{ flex: '1 1 250px' }}
        />
        <Box sx={{ flex: '1 1 200px', px: 2 }}>
          <Typography gutterBottom variant="caption">Minimum Rating: {minRating.toFixed(1)}</Typography>
          <Slider
            value={minRating}
            onChange={(_ :any, newValue : number) => setMinRating(newValue)}
            aria-labelledby="minimum-rating-slider"
            valueLabelDisplay="auto"
            step={0.5}
            min={0}
            max={5}
          />
        </Box>
      </Paper>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : freelancers.length > 0 ? (
        <>
          <Grid container spacing={3}>
            {freelancers.map((freelancer) => (
              <Grid item key={freelancer.id} xs={12} sm={6} md={4} lg={3}>
                <FreelancerCard freelancer={freelancer} />
              </Grid>
            ))}
          </Grid>
          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Pagination
                count={totalPages}
                page={page}
                onChange={(_:any, value: number) => setPage(value)}
                color="primary"
              />
            </Box>
          )}
        </>
      ) : (
        <Box sx={{ textAlign: 'center', py: 8 }}>
            <Users size={64} className="text-gray-400 mx-auto mb-4" />
            <Typography variant="h6" color="text.secondary">No freelancers found.</Typography>
            <Typography variant="body2" color="text.secondary">Try adjusting your search filters.</Typography>
        </Box>
      )}
    </Box>
  );
};

export default BrowseFreelancersPage;