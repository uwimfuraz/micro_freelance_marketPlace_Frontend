import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Avatar,
  Paper,
  Grid,
  Chip,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Alert,
} from '@mui/material';
import { User } from '../types';
import { useAppSelector, useAppDispatch, RootState } from '../store'; // FIXED: Import RootState
import { AuthState, getCurrentUserAsync } from '../store/slices/authSlice'; // FIXED: Import AuthState
import { Edit, Save, PlusCircle, Trash2, X } from 'lucide-react';
import { updateProfile } from '../services/authAPI';

const Profile: React.FC = () => {
  const dispatch = useAppDispatch();
  // FIXED: Explicitly type the selector's return to AuthState
  const { user } = useAppSelector((state: RootState) => state.auth as AuthState);
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState<Partial<User>>({});
  const [isAddingSkill, setIsAddingSkill] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setEditedUser(user);
    }
  }, [user]);

  const handleEditClick = () => {
    setEditedUser(user || {});
    setIsEditing(true);
    setSaveError(null);
    setSaveSuccess(null);
  };

  const handleSave = async () => {
    if (!user?.id) return;
    setIsSaving(true);
    setSaveError(null);
    setSaveSuccess(null);
    try {
      // FIXED: Removed unused 'updated' variable
      await updateProfile(editedUser); // Assuming updateProfile takes userId
      await dispatch(getCurrentUserAsync()).unwrap();
      setIsEditing(false);
      setSaveSuccess("Profile updated successfully!");
      setTimeout(() => setSaveSuccess(null), 3000);
    } catch (err: any) {
      setSaveError(err?.response?.data?.message || 'Failed to update profile.');
      console.error('Error saving profile:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setSaveError(null);
    setSaveSuccess(null);
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !editedUser.skills?.includes(newSkill.trim())) {
      setEditedUser(prev => ({
        ...prev,
        skills: [...(prev.skills || []), newSkill.trim()]
      }));
    }
    setNewSkill('');
    setIsAddingSkill(false);
  };

  // FIXED: Explicitly typed 'skillToRemove' as string
  const handleRemoveSkill = (skillToRemove: string) => {
    setEditedUser(prev => ({
      ...prev,
      skills: prev.skills?.filter(s => s !== skillToRemove)
    }));
  };

  // FIXED: Explicitly typed 'event' as React.ChangeEvent<HTMLInputElement>
  const handleSkillInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setNewSkill(event.target.value);
  };

  if (!user) return <Typography sx={{ m: 3 }}>Please login to view your profile</Typography>;

  return (
    <Box sx={{ p: 3, maxWidth: 1200, mx: 'auto' }}>
      {saveError && <Alert severity="error" sx={{ mb: 2 }}>{saveError}</Alert>}
      {saveSuccess && <Alert severity="success" sx={{ mb: 2 }}>{saveSuccess}</Alert>}

      <Paper sx={{ p: 4, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4} sx={{ textAlign: 'center' }}>
            <Avatar
              src={editedUser.avatar || user.avatar}
              sx={{ width: 150, height: 150, mx: 'auto', mb: 2 }}
            />
            {isEditing ? (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Button
                  startIcon={isSaving ? <CircularProgress size={20} color="inherit" /> : <Save />}
                  variant="contained"
                  onClick={handleSave}
                  disabled={isSaving}
                >
                  Save Changes
                </Button>
                <Button
                  startIcon={<X />}
                  variant="outlined"
                  onClick={handleCancelEdit}
                  disabled={isSaving}
                >
                  Cancel
                </Button>
              </Box>
            ) : (
              <Button
                startIcon={<Edit />}
                variant="outlined"
                onClick={handleEditClick}
              >
                Edit Profile
              </Button>
            )}
          </Grid>
          <Grid item xs={12} md={8}>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
              {editedUser.firstName} {editedUser.lastName}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary" gutterBottom>
              {editedUser.email}
            </Typography>
            <Typography variant="subtitle2" color="primary" gutterBottom sx={{ textTransform: 'capitalize' }}>
              {editedUser.role}
            </Typography>

            {isEditing ? (
              <>
                <TextField
                  fullWidth
                  label="First Name"
                  value={editedUser.firstName || ''}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditedUser(prev => ({ ...prev, firstName: e.target.value }))}
                  sx={{ mt: 2 }}
                />
                <TextField
                  fullWidth
                  label="Last Name"
                  value={editedUser.lastName || ''}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditedUser(prev => ({ ...prev, lastName: e.target.value }))}
                  sx={{ mt: 2 }}
                />
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Bio"
                  value={editedUser.bio || ''}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setEditedUser(prev => ({ ...prev, bio: e.target.value }))}
                  sx={{ mt: 2 }}
                />
              </>
            ) : (
              <>
                <Typography variant="h6" sx={{ mt: 3, fontWeight: 'bold' }}>Bio</Typography>
                <Typography variant="body1" sx={{ mt: 1, whiteSpace: 'pre-wrap' }}>
                  {user.bio || 'No bio provided.'}
                </Typography>
              </>
            )}

            {user.role === 'freelancer' && (
              <>
                <Typography variant="h6" sx={{ mt: 3, mb: 1, fontWeight: 'bold' }}>
                  Skills
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {(isEditing ? editedUser.skills : user.skills)?.map(skill => (
                    <Chip
                      key={skill}
                      label={skill}
                      onDelete={isEditing ? () => handleRemoveSkill(skill) : undefined}
                      deleteIcon={isEditing ? <Trash2 size={16} /> : undefined}
                    />
                  ))}
                  {isEditing && (
                    <Chip
                      label="+ Add Skill"
                      onClick={() => setIsAddingSkill(true)}
                      color="primary"
                      variant="outlined"
                      icon={<PlusCircle size={16} />}
                    />
                  )}
                </Box>

                <Typography variant="h6" sx={{ mt: 3, mb: 1, fontWeight: 'bold' }}>
                  Statistics
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={6} sm={3}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Completed Projects
                    </Typography>
                    <Typography variant="h6">
                      {user.completedProjects || 0}
                    </Typography>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Total Earnings
                    </Typography>
                    <Typography variant="h6">
                      ${parseFloat(String(user.totalEarnings) || '0').toFixed(2)}
                    </Typography>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Rating
                    </Typography>
                    <Typography variant="h6">
                      {parseFloat(String(user.rating) || '0').toFixed(1)}
                    </Typography>
                  </Grid>
                </Grid>
              </>
            )}
          </Grid>
        </Grid>
      </Paper>

      <Dialog open={isAddingSkill} onClose={() => setIsAddingSkill(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 'bold' }}>Add New Skill</DialogTitle>
        <DialogContent dividers>
          <TextField
            autoFocus
            margin="dense"
            label="Skill Name"
            fullWidth
            value={newSkill}
            onChange={handleSkillInputChange}
            onKeyPress={(e: React.KeyboardEvent) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddSkill();
              }
            }}
          />
        </DialogContent>
        <DialogActions sx={{ p: '16px 24px' }}>
          <Button onClick={() => setIsAddingSkill(false)}>Cancel</Button>
          <Button onClick={handleAddSkill} variant="contained">
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Profile;