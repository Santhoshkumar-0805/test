import React from 'react';
import { Box, Grid, Paper, Typography } from '@mui/material';
import DashboardLayout from '../../components/DashboardLayout';

const SuperAdminDashboard = () => {
  return (
    <DashboardLayout title="Super Admin Dashboard">
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">System Users</Typography>
            <Typography variant="h3">128</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Schools</Typography>
            <Typography variant="h3">4</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Attendance Alerts</Typography>
            <Typography variant="h3">12</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">AI Configuration</Typography>
            <Typography>Manage agent settings and review system logs.</Typography>
          </Paper>
        </Grid>
      </Grid>
    </DashboardLayout>
  );
};

export default SuperAdminDashboard;
