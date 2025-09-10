// frontend/src/components/Tasks/TaskFilters.tsx
import React from 'react';
import {
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
} from '@mui/material';
import { TaskCategory } from '../../types';
import { SelectChangeEvent } from '@mui/material/Select';

interface TaskFiltersProps {
  categories: TaskCategory[];
  selectedCategory: string;
  onCategoryChange: (event: SelectChangeEvent<string>) => void;
  budgetRange: [number, number];
  onBudgetChange: (event: Event, newValue: number | number[]) => void;
  deadline: string;
  onDeadlineChange: (event: SelectChangeEvent<string>) => void;
}

const TaskFilters: React.FC<TaskFiltersProps> = ({
  categories,
  selectedCategory,
  onCategoryChange,
  budgetRange,
  onBudgetChange,
  deadline,
  onDeadlineChange,
}) => {
  return (
    <Box>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
        Filters
      </Typography>

      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel id="category-filter-label">Category</InputLabel>
        <Select
          labelId="category-filter-label"
          value={selectedCategory}
          onChange={onCategoryChange}
          label="Category"
        >
          <MenuItem value=""><em>All Categories</em></MenuItem>
          {categories.map((category) => (
            <MenuItem key={category.id} value={category.id}>
              {category.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <Typography gutterBottom sx={{ mt: 2, fontWeight: 'medium' }}>
        Budget Range (${budgetRange[0]} - ${budgetRange[1] === 10000 ? '10000+' : budgetRange[1]})
      </Typography>
      <Slider
        value={budgetRange}
        onChange={onBudgetChange}
        valueLabelDisplay="auto"
        min={0}
        max={10000}
        step={100}
        disableSwap
      />

      <FormControl fullWidth sx={{ mt: 2 }}>
        <InputLabel id="deadline-filter-label">Deadline</InputLabel>
        <Select
          labelId="deadline-filter-label"
          value={deadline}
          onChange={onDeadlineChange}
          label="Deadline"
        >
          <MenuItem value=""><em>Any Time</em></MenuItem>
          <MenuItem value="week">Within a Week</MenuItem>
          <MenuItem value="month">Within a Month</MenuItem>
          <MenuItem value="three_months">Within 3 Months</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
};

export default TaskFilters;