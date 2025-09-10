// frontend/src/components/Freelancers/FreelancerCard.tsx
import React from 'react';
import { User } from '../../types';
import {
  Card,
  CardContent,
  Typography,
  Avatar,
  Box,
  Chip,
  Rating,
  Button,
  Divider,
} from '@mui/material';
import { Link } from 'react-router-dom';
import {  Briefcase } from 'lucide-react';

interface FreelancerCardProps {
  freelancer: User;
}

const FreelancerCard: React.FC<FreelancerCardProps> = ({ freelancer }) => {
  const ratingValue = typeof freelancer.rating === 'string'
    ? parseFloat(freelancer.rating)
    : freelancer.rating || 0;

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: 'box-shadow 0.3s, transform 0.3s', '&:hover': { boxShadow: 6, transform: 'translateY(-4px)' } }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar
            src={freelancer.avatar}
            sx={{ width: 64, height: 64, mr: 2 }}
          >
            {freelancer.firstName?.[0]}{freelancer.lastName?.[0]}
          </Avatar>
          <Box>
            <Typography variant="h6" component="h3" sx={{ fontWeight: 'bold' }}>
              {freelancer.firstName} {freelancer.lastName}
            </Typography>
            <Rating value={ratingValue} precision={0.5} readOnly size="small" />
          </Box>
        </Box>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            height: '60px', // Fixed height for 3 lines of text
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {freelancer.bio || 'No bio available.'}
        </Typography>

        <Box sx={{ minHeight: '56px', mb: 2 }}>
          {freelancer.skills?.slice(0, 4).map((skill) => (
            <Chip key={skill} label={skill} size="small" sx={{ m: 0.5 }} />
          ))}
          {freelancer.skills && freelancer.skills.length > 4 && (
             <Chip label={`+${freelancer.skills.length - 4}`} size="small" variant="outlined" sx={{ m: 0.5 }} />
          )}
        </Box>
      </CardContent>
      <Divider />
      <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Briefcase size={16} color="action" />
            <Typography variant="body2" color="text.secondary">
                {freelancer.completedProjects || 0} Projects
            </Typography>
        </Box>
        <Button
          component={Link}
          to={`/profile/${freelancer.id}`} // Assuming profile pages will be at /profile/:id
          variant="contained"
          size="small"
        >
          View Profile
        </Button>
      </Box>
    </Card>
  );
};

export default FreelancerCard;