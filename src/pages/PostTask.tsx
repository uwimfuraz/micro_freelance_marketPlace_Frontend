import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTask, getCategories } from '../services/tasksAPI';
import { TaskCategory } from '../types';
import {
  Box,
  Typography,
  TextField,
  Button,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Alert,
  CircularProgress,
  Chip,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
// FIXED: Corrected typo in import path
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

// FIXED: Corrected Zod schema for cross-field budget validation
const taskSchema = z.object({
  title: z.string().min(10, 'Title must be at least 10 characters').max(100, 'Title cannot exceed 100 characters'),
  description: z.string().min(50, 'Description must be at least 50 characters').max(2000, 'Description cannot exceed 2000 characters'),
  categoryName: z.string().min(1, 'Category is required'),
  budgetMin: z.number().min(1, 'Minimum budget must be at least $1'),
  budgetMax: z.number().min(1, 'Maximum budget must be at least $1'),
  budgetType: z.enum(['fixed', 'hourly'], { message: "Budget type is required" }),
  deadline: z.string().min(1, 'Deadline is required').refine((val) => new Date(val) > new Date(), { message: 'Deadline must be in the future' }),
  skills: z.array(z.string().min(1, 'Skill cannot be empty')).min(1, 'At least one skill is required'),
}).refine((data) => data.budgetMax >= data.budgetMin, { // Cross-field validation on the object
  message: "Maximum budget must be greater than or equal to minimum budget",
  path: ["budgetMax"], // Associate error with budgetMax field
});

type TaskFormData = z.infer<typeof taskSchema>;

const PostTask: React.FC = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<TaskCategory[]>([]);
  const [newSkill, setNewSkill] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: '',
      description: '',
      categoryName: '',
      budgetMin: 0,
      budgetMax: 0,
      budgetType: 'fixed',
      deadline: '',
      skills: [],
    }
  });

  const watchSkills = watch('skills');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const fetchedCategories = await getCategories();
        setCategories(fetchedCategories);
      } catch (err: any) {
        setApiError(err?.response?.data?.message || 'Failed to load categories.');
        console.error('Error fetching categories:', err);
      }
    };
    fetchCategories();
  }, []);

  const handleAddSkill = () => {
    if (newSkill.trim() && !watchSkills.includes(newSkill.trim())) {
      setValue('skills', [...watchSkills, newSkill.trim()], { shouldValidate: true });
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setValue('skills', watchSkills.filter(skill => skill !== skillToRemove), { shouldValidate: true });
  };

  const onSubmit = async (data: TaskFormData) => {
    setIsSubmitting(true);
    setApiError(null);
    try {
      await createTask(data);
      reset();
      navigate('/my-tasks');
    } catch (err: any) {
      setApiError(err?.response?.data?.message || 'Failed to post task. Please try again.');
      console.error('Error creating task:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', p: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
        Post a New Task
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 3 }}>
        Tell us about your project and find the perfect freelancer.
      </Typography>

      {apiError && <Alert severity="error" sx={{ mb: 3 }}>{apiError}</Alert>}

      <form onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="title"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Task Title"
              fullWidth
              margin="normal"
              error={!!errors.title}
              helperText={errors.title?.message}
              placeholder="e.g., Develop a responsive e-commerce website"
            />
          )}
        />

        <Controller
          name="description"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Description"
              fullWidth
              multiline
              rows={6}
              margin="normal"
              error={!!errors.description}
              helperText={errors.description?.message}
              placeholder="Provide a detailed description of your project requirements, deliverables, and expectations."
            />
          )}
        />

        <FormControl fullWidth margin="normal" error={!!errors.categoryName}>
          <InputLabel>Category</InputLabel>
          <Controller
            name="categoryName"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                label="Category"
              >
                <MenuItem value=""><em>Select a Category</em></MenuItem>
                {categories.map((cat) => (
                  <MenuItem key={cat.id} value={cat.name}>{cat.name}</MenuItem>
                ))}
              </Select>
            )}
          />
          {errors.categoryName && <Typography color="error" variant="caption">{errors.categoryName.message}</Typography>}
        </FormControl>

        <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
          <Controller
            name="budgetMin"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Minimum Budget ($)"
                type="number"
                fullWidth
                margin="normal"
                error={!!errors.budgetMin}
                helperText={errors.budgetMin?.message}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => field.onChange(parseFloat(e.target.value) || 0)}
              />
            )}
          />
          <Controller
            name="budgetMax"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Maximum Budget ($)"
                type="number"
                fullWidth
                margin="normal"
                error={!!errors.budgetMax}
                helperText={errors.budgetMax?.message}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => field.onChange(parseFloat(e.target.value) || 0)}
              />
            )}
          />
        </Box>

        <FormControl fullWidth margin="normal" error={!!errors.budgetType}>
          <InputLabel>Budget Type</InputLabel>
          <Controller
            name="budgetType"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                label="Budget Type"
              >
                <MenuItem value="fixed">Fixed Price</MenuItem>
                <MenuItem value="hourly">Hourly Rate</MenuItem>
              </Select>
            )}
          />
          {errors.budgetType && <Typography color="error" variant="caption">{errors.budgetType.message}</Typography>}
        </FormControl>

        <Controller
          name="deadline"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Deadline"
              type="date"
              fullWidth
              margin="normal"
              InputLabelProps={{ shrink: true }}
              error={!!errors.deadline}
              helperText={errors.deadline?.message}
            />
          )}
        />

        <Box sx={{ mt: 3 }}>
          <Typography variant="h6" gutterBottom>Required Skills</Typography>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
            {watchSkills.map((skill) => (
              <Chip key={skill} label={skill} onDelete={() => handleRemoveSkill(skill)} />
            ))}
          </Box>
          <TextField
            label="Add Skill"
            value={newSkill}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewSkill(e.target.value)}
            onKeyPress={(e: React.KeyboardEvent) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddSkill();
              }
            }}
            size="small"
            sx={{ mr: 1, mb: 1 }}
          />
          <Button onClick={handleAddSkill} variant="outlined" size="small">Add Skill</Button>
          {errors.skills && <Typography color="error" variant="caption" display="block" sx={{ mt: 1 }}>{errors.skills.message}</Typography>}
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          color="primary"
          disabled={isSubmitting}
          sx={{ mt: 4, py: 1.5 }}
        >
          {isSubmitting ? <CircularProgress size={24} color="inherit" /> : 'Post Task'}
        </Button>
      </form>
    </Box>
  );
};

export default PostTask;