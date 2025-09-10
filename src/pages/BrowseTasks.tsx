// frontend/src/pages/BrowseTasks.tsx
import React, { useEffect, useState, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import { Search as SearchIcon, SlidersHorizontal, Grid, List, Briefcase as BriefcaseIcon } from 'lucide-react';
import {
  Box,
  TextField,
  Button,
  Chip,
  ToggleButtonGroup,
  ToggleButton,
  InputAdornment,
  Typography,
  Drawer,
  Alert,
  Pagination,
  Grid as MuiGrid,
  Skeleton,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material/Select';

import TaskCard from '../components/Tasks/TaskCard';
import TaskFilters from '../components/Tasks/TaskFilters';
import { fetchTasksAsync } from '../store/slices/tasksSlice';
import { SearchFilters, TaskCategory } from '../types';
import { getCategories } from '../services/tasksAPI';
import { useDebounce } from '../hooks/useDebounce';
import { CardContent } from '@mui/material';
import { Card } from '@mui/material';
import { Divider } from '@mui/material';
import { Paper } from '@mui/material';

const BrowseTasks: React.FC = () => {
  const dispatch = useAppDispatch();
  const { tasks, isLoading, error, totalPages } = useAppSelector((state) => state.tasks);
  
  // Local state for filter controls
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [categories, setCategories] = useState<TaskCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [budgetRange, setBudgetRange] = useState<[number, number]>([0,1000000000]);
  const [deadline, setDeadline] = useState<'week' | 'month' | 'three_months' | ''>('');
  
  // UI state
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  // Fetch static data (categories) once on component mount
  useEffect(() => {
    const loadFilterOptions = async () => {
      try {
        const categoriesData = await getCategories();
        setCategories(categoriesData);
      } catch (err) {
        console.error('Error loading filter options:', err);
      }
    };
    loadFilterOptions();
  }, []);
  
  // The main effect to fetch tasks whenever a filter or page changes
  useEffect(() => {
    const filters: SearchFilters = {
      category: categories.find(c => c.id === selectedCategory),
      skills: selectedSkills.length > 0 ? selectedSkills : undefined,
      deadline: deadline || undefined,
      budget: { min: budgetRange[0], max: budgetRange[1] },
      searchTerm: debouncedSearchTerm || undefined,
    };
    dispatch(fetchTasksAsync({ page, filters }));
  }, [selectedCategory, selectedSkills, deadline, budgetRange, dispatch, categories, page, debouncedSearchTerm]);
  
  // Memoize active filters for display
  const activeFilters = useMemo(() => {
    const filters = [];
    if (selectedCategory) {
        const category = categories.find(c => c.id === selectedCategory);
        if (category) filters.push({ type: 'category', label: `Category: ${category.name}`, value: selectedCategory });
    }
    selectedSkills.forEach(skill => filters.push({ type: 'skill', label: skill, value: skill }));
    return filters;
  }, [selectedCategory, selectedSkills, categories]);
  
  // Handlers for filter changes
  const resetFilters = () => {
    setSelectedCategory('');
    setSelectedSkills([]);
    setBudgetRange([0, 10000]);
    setDeadline('');
    setSearchTerm('');
    setPage(1);
  };

  const handleRemoveFilter = (filter: { type: string, value: string }) => {
    if (filter.type === 'category') {
        setSelectedCategory('');
    }
    if (filter.type === 'skill') {
        setSelectedSkills(prev => prev.filter(s => s !== filter.value));
    }
    setPage(1);
  };
  
  const handlePageChange = (_: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  const filterProps = {
    categories,
    selectedCategory,
    onCategoryChange: (e: SelectChangeEvent<string>) => { setPage(1); setSelectedCategory(e.target.value); },
    budgetRange,
    onBudgetChange: (_: Event, value: number | number[]) => setBudgetRange(value as [number, number]),
    deadline,
    onDeadlineChange: (e: SelectChangeEvent<string>) => { setPage(1); setDeadline(e.target.value as any); },
  };

  return (
    <Box sx={{ p: 3 }}>
      <MuiGrid container spacing={4}>
        {/* ENHANCEMENT: Persistent Filter Sidebar on Desktop */}
        {isDesktop && (
          <MuiGrid item md={3}>
            <Paper sx={{ p: 2, position: 'sticky', top: '20px', borderRadius: 3 }}>
              <TaskFilters {...filterProps} />
            </Paper>
          </MuiGrid>
        )}

        <MuiGrid item xs={12} md={9}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
            Browse Tasks
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            Find projects that match your skills and interests.
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, my: 3, flexWrap: 'wrap' }}>
            <TextField
              fullWidth
              sx={{ flexGrow: 1, minWidth: '200px' }}
              placeholder="Search by keyword (e.g., 'React developer')"
              InputProps={{
                startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment>,
              }}
              value={searchTerm}
              onChange={(e : any) => setSearchTerm(e.target.value)}
            />
            {!isDesktop && (
              <Button variant="outlined" color="primary" onClick={() => setIsFilterDrawerOpen(true)} startIcon={<SlidersHorizontal />}>
                Filters
              </Button>
            )}
            <ToggleButtonGroup value={viewMode} exclusive onChange={(_ : any, newMode: any ) => newMode && setViewMode(newMode)}>
              <ToggleButton value="grid"><Grid /></ToggleButton>
              <ToggleButton value="list"><List /></ToggleButton>
            </ToggleButtonGroup>
          </Box>
          
          {/* ENHANCEMENT: Active Filters Display */}
          {activeFilters.length > 0 && (
              <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap', alignItems: 'center' }}>
                  <Typography variant="body2" sx={{ fontWeight: 'medium' }}>Active Filters:</Typography>
                  {activeFilters.map(filter => (
                      <Chip key={filter.value} label={filter.label} onDelete={() => handleRemoveFilter(filter)} />
                  ))}
                  <Button size="small" onClick={resetFilters}>Clear All</Button>
              </Box>
          )}

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          {isLoading ? (
            // ENHANCEMENT: Skeleton Loading
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: '1fr 1fr 1fr' }, gap: 3 }}>
              {Array.from(new Array(6)).map((_, index) => (
                <Card key={index} sx={{ borderRadius: 3 }}>
                  <CardContent sx={{ p: 3 }}>
                    <Skeleton variant="text" width="40%" sx={{ mb: 1 }}/>
                    <Skeleton variant="text" height={40} />
                    <Skeleton variant="rectangular" height={60} sx={{ my: 2 }} />
                    <Skeleton variant="text" width="80%" />
                    <Divider sx={{ my: 2 }} />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Skeleton variant="text" width="30%" />
                        <Skeleton variant="circular" width={24} height={24} />
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Box>
          ) : tasks.length > 0 ? (
            <Box sx={{ display: viewMode === 'grid' ? 'grid' : 'flex', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: '1fr 1fr 1fr' }, gap: 3, flexDirection: viewMode === 'list' ? 'column' : undefined }}>
              {tasks.map((task) => (
                <TaskCard key={task.id} task={task} view={viewMode} />
              ))}
            </Box>
          ) : (
            // ENHANCEMENT: Improved "No Results" State
            <Box sx={{ textAlign: 'center', py: 8 }}>
                <BriefcaseIcon size={64} className="text-gray-400 mx-auto mb-4" />
                <Typography variant="h6" color="text.secondary">No tasks found matching your criteria.</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Try adjusting or clearing your search filters.</Typography>
                <Button variant="outlined" onClick={resetFilters}>Clear All Filters</Button>
            </Box>
          )}

          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Pagination count={totalPages} page={page} onChange={handlePageChange} color="primary" />
            </Box>
          )}

        </MuiGrid>
      </MuiGrid>

      {/* Filter Drawer for Mobile */}
      <Drawer
        anchor="right"
        open={isFilterDrawerOpen && !isDesktop}
        onClose={() => setIsFilterDrawerOpen(false)}
        PaperProps={{ sx: { width: 300 } }}
      >
        <Box sx={{ p: 3 }}>
            <TaskFilters {...filterProps} />
            <Button onClick={() => setIsFilterDrawerOpen(false)} variant="contained" fullWidth sx={{ mt: 3 }}>
                Show Results
            </Button>
        </Box>
      </Drawer>
    </Box>
  );
};

export default BrowseTasks;