import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Box } from '@mui/material';
import {  useAppDispatch } from '../store';
import { getMilestonesAsync } from '../store/slices/milestonesSlice';

const MilestonesManagement: React.FC = () => {
  const { taskId } = useParams<{ taskId: string }>();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (taskId) {
      dispatch(getMilestonesAsync(taskId));
    }
  }, [taskId, dispatch]);


  return (
    <Box>
    </Box>
  );
};

export default MilestonesManagement;