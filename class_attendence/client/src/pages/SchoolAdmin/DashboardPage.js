import React from 'react';
import { Box, Grid, Paper, Typography } from '@mui/material';
import DashboardLayout from '../../components/DashboardLayout';

const SchoolAdminDashboard = () => {
  return (
    <DashboardLayout title="School Admin Dashboard">
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Teachers</Typography>
            <Typography variant="h3">8</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Students</Typography>
            <Typography variant="h3">240</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Average Attendance</Typography>
            <Typography variant="h3">92%</Typography>
          </Paper>
        </Grid>
      </Grid>
    </DashboardLayout>
  );
};

export default SchoolAdminDashboard;
