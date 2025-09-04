/* eslint-disable import/no-unresolved */
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search as SearchIcon, SlidersHorizontal, Grid, List } from 'lucide-react';
import TaskCard from '../components/Tasks/TaskCard';
import { RootState } from '../store';
import { fetchTasksAsync, setFilters } from '../store/slices/tasksSlice';
import { SearchFilters, TaskCategory } from '../types';
import { getCategories, getPopularSkills } from '../services/tasksAPI';
import { 
  Box,
  Paper,
  TextField,
  Button,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  ToggleButtonGroup,
  ToggleButton,
  InputAdornment,
  Typography,
} from '@mui/material';
// Removed SelectChangeEvent typing to avoid extra module type dependency

const BrowseTasks: React.FC = () => {
  const dispatch = useDispatch();
  const { tasks, isLoading, pagination, filters } = useSelector((state: RootState) => state.tasks);
  
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [localFilters, setLocalFilters] = useState<SearchFilters>(filters);

  const categories = getCategories();
  const popularSkills = getPopularSkills();

  useEffect(() => {
    dispatch(fetchTasksAsync({ page: 1, filters }) as any);
  }, [dispatch, filters]);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real app, you'd include search query in filters
    console.log('Searching for:', searchQuery);
  };

  const handleApplyFilters = () => {
    dispatch(setFilters(localFilters));
    setShowFilters(false);
  };

  const handleClearFilters = () => {
    const emptyFilters = {};
    setLocalFilters(emptyFilters);
    dispatch(setFilters(emptyFilters));
  };

  const getCategoryLabel = (category: string) => {
    const labels = {
      web_development: 'Web Development',
      mobile_development: 'Mobile Development',
      design: 'Design',
      writing: 'Writing',
      marketing: 'Marketing',
      data_entry: 'Data Entry',
      virtual_assistant: 'Virtual Assistant',
      translation: 'Translation',
      video_editing: 'Video Editing',
      other: 'Other',
    };
    return labels[category as keyof typeof labels] || 'Other';
  };

  const activeFilterCount = Object.keys(filters).filter(key => {
    const value = filters[key as keyof SearchFilters];
    if (Array.isArray(value)) return value.length > 0;
    if (typeof value === 'object' && value !== null) return true;
    return Boolean(value);
  }).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Browse Tasks</h1>
        <p className="text-gray-600 mt-1">
          Find projects that match your skills and interests
        </p>
      </div>

      {/* Search and Filters */}
      <Paper elevation={0} sx={{ p: 3 }}>
        <Box component="form" onSubmit={handleSearch} sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <TextField
            fullWidth
            placeholder="Search tasks, skills, or keywords..."
            value={searchQuery}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon size={18} />
                </InputAdornment>
              ),
            }}
          />
          <Button type="submit" variant="contained" color="primary">
            Search
          </Button>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Button onClick={() => setShowFilters(!showFilters)} startIcon={<SlidersHorizontal size={16} />}>
              Filters
            </Button>
            {activeFilterCount > 0 && (
              <Chip label={activeFilterCount} color="primary" size="small" />
            )}
            {activeFilterCount > 0 && (
              <Button onClick={handleClearFilters} size="small">
                Clear all filters
              </Button>
            )}
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="body2" color="text.secondary">View:</Typography>
            <ToggleButtonGroup
              size="small"
              exclusive
              value={viewMode}
              onChange={(_: React.MouseEvent<HTMLElement>, val: 'grid' | 'list' | null) => val && setViewMode(val)}
            >
              <ToggleButton value="grid"><Grid className="h-4 w-4" /></ToggleButton>
              <ToggleButton value="list"><List className="h-4 w-4" /></ToggleButton>
            </ToggleButtonGroup>
          </Box>
        </Box>

        {/* Filters Panel */}
        {showFilters && (
          <Box sx={{ mt: 2, p: 2, bgcolor: 'background.default', borderRadius: 2 }}>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 2 }}>
              {/* Category Filter */}
              <FormControl fullWidth>
                <InputLabel id="category-label">Category</InputLabel>
                <Select
                  labelId="category-label"
                  label="Category"
                  value={localFilters.category || ''}
                  onChange={(e: any) =>
                    setLocalFilters({
                      ...localFilters,
                      category: (e.target.value as TaskCategory) || undefined,
                    })
                  }
                >
                  <MenuItem value="">All Categories</MenuItem>
                  {categories.map((category) => (
                    <MenuItem key={category} value={category}>
                      {getCategoryLabel(category)}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              {/* Budget Filter */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>Budget Range</Typography>
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
                  <TextField
                    type="number"
                    label="Min"
                    value={localFilters.budget?.min || ''}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setLocalFilters({
                        ...localFilters,
                        budget: {
                          ...localFilters.budget,
                          min: Number(e.target.value) || 0,
                          max: localFilters.budget?.max || 10000,
                        },
                      })
                    }
                  />
                  <TextField
                    type="number"
                    label="Max"
                    value={localFilters.budget?.max || ''}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setLocalFilters({
                        ...localFilters,
                        budget: {
                          min: localFilters.budget?.min || 0,
                          max: Number(e.target.value) || 10000,
                        },
                      })
                    }
                  />
                </Box>
              </Box>

              {/* Deadline Filter */}
              <FormControl fullWidth>
                <InputLabel id="deadline-label">Deadline</InputLabel>
                <Select
                  labelId="deadline-label"
                  label="Deadline"
                  value={localFilters.deadline || ''}
                  onChange={(e: any) =>
                    setLocalFilters({
                      ...localFilters,
                      deadline: (e.target.value as 'week' | 'month' | 'three_months') || undefined,
                    })
                  }
                >
                  <MenuItem value="">Any Deadline</MenuItem>
                  <MenuItem value="week">Within a week</MenuItem>
                  <MenuItem value="month">Within a month</MenuItem>
                  <MenuItem value="three_months">Within 3 months</MenuItem>
                </Select>
              </FormControl>

              {/* Sort By */}
              <FormControl fullWidth>
                <InputLabel id="sortby-label">Sort By</InputLabel>
                <Select
                  labelId="sortby-label"
                  label="Sort By"
                  value={localFilters.sortBy || ''}
                  onChange={(e: any) =>
                    setLocalFilters({
                      ...localFilters,
                      sortBy: (e.target.value as 'newest' | 'budget_high' | 'budget_low' | 'deadline') || undefined,
                    })
                  }
                >
                  <MenuItem value="">Default</MenuItem>
                  <MenuItem value="newest">Newest First</MenuItem>
                  <MenuItem value="budget_high">Highest Budget</MenuItem>
                  <MenuItem value="budget_low">Lowest Budget</MenuItem>
                  <MenuItem value="deadline">Deadline</MenuItem>
                </Select>
              </FormControl>
            </Box>

            {/* Skills Filter */}
            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>Skills</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {popularSkills.slice(0, 15).map((skill) => {
                  const selected = localFilters.skills?.includes(skill) || false;
                  return (
                    <Chip
                      key={skill}
                      label={skill}
                      color={selected ? 'primary' : 'default'}
                      variant={selected ? 'filled' : 'outlined'}
                      onClick={() => {
                        const currentSkills = localFilters.skills || [];
                        if (!selected) {
                          setLocalFilters({ ...localFilters, skills: [...currentSkills, skill] });
                        } else {
                          setLocalFilters({ ...localFilters, skills: currentSkills.filter((s) => s !== skill) });
                        }
                      }}
                      size="small"
                    />
                  );
                })}
              </Box>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1.5, mt: 2 }}>
              <Button onClick={() => setShowFilters(false)}>Cancel</Button>
              <Button onClick={handleApplyFilters} variant="contained">Apply Filters</Button>
            </Box>
          </Box>
        )}
      </Paper>

      {/* Results */}
      <div className="flex justify-between items-center">
        <p className="text-gray-600">
          {pagination.totalItems} tasks found
        </p>
      </div>

      {/* Tasks Grid/List */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
                <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3 mb-4"></div>
                <div className="flex space-x-2 mb-4">
                  <div className="h-6 bg-gray-200 rounded w-16"></div>
                  <div className="h-6 bg-gray-200 rounded w-20"></div>
                </div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={`${
          viewMode === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' 
            : 'space-y-4'
        }`}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && tasks.length === 0 && (
        <div className="text-center py-12">
          <SearchIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No tasks found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Try adjusting your search criteria or clearing the filters.
          </p>
        </div>
      )}

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-center space-x-2">
          <button
            disabled={pagination.currentPage === 1}
            onClick={() => dispatch(fetchTasksAsync({ page: pagination.currentPage - 1, filters }) as any)}
            className="px-3 py-2 text-sm text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          
          {[...Array(Math.min(5, pagination.totalPages))].map((_, i) => {
            const page = i + 1;
            const isActive = page === pagination.currentPage;
            
            return (
              <Button
                key={page}
                onClick={() => dispatch(fetchTasksAsync({ page, filters }) as any)}
                variant={isActive ? 'contained' : 'text'}
                size="small"
              >
                {page}
              </Button>
            );
          })}
          
          <button
            disabled={pagination.currentPage === pagination.totalPages}
            onClick={() => dispatch(fetchTasksAsync({ page: pagination.currentPage + 1, filters }) as any)}
            className="px-3 py-2 text-sm text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default BrowseTasks;