import React from 'react';
import { Box, Grid, Paper, Typography } from '@mui/material';
import DashboardLayout from '../../components/DashboardLayout';

const StudentDashboard = () => {
  return (
    <DashboardLayout title="Student Dashboard">
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Attendance %</Typography>
            <Typography variant="h3">89%</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Days Absent</Typography>
            <Typography variant="h3">5</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Risk Status</Typography>
            <Typography variant="h3">Medium</Typography>
          </Paper>
        </Grid>
      </Grid>
    </DashboardLayout>
  );
};

export default StudentDashboard;
