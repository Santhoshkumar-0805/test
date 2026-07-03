import React from 'react';
import { Box, Grid, Paper, Typography } from '@mui/material';
import DashboardLayout from '../../components/DashboardLayout';

const TeacherDashboard = () => {
  return (
    <DashboardLayout title="Teacher Dashboard">
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Classes</Typography>
            <Typography variant="h3">3</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Students Today</Typography>
            <Typography variant="h3">72</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Alerts</Typography>
            <Typography variant="h3">4</Typography>
          </Paper>
        </Grid>
      </Grid>
    </DashboardLayout>
  );
};

export default TeacherDashboard;
