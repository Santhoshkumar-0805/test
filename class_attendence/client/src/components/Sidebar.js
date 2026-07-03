import React from 'react';
import { Drawer, List, ListItemButton, ListItemIcon, ListItemText, Toolbar } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import EventNoteIcon from '@mui/icons-material/EventNote';
import ChatIcon from '@mui/icons-material/Chat';
import InsertChartIcon from '@mui/icons-material/InsertChart';

const menuItemsByRole = {
  SuperAdmin: [
    { text: 'Dashboard', icon: <DashboardIcon /> },
    { text: 'Schools', icon: <PeopleIcon /> },
    { text: 'Attendance', icon: <EventNoteIcon /> },
    { text: 'Reports', icon: <InsertChartIcon /> }
  ],
  SchoolAdmin: [
    { text: 'Dashboard', icon: <DashboardIcon /> },
    { text: 'Teachers', icon: <PeopleIcon /> },
    { text: 'Students', icon: <PeopleIcon /> },
    { text: 'Reports', icon: <InsertChartIcon /> }
  ],
  Teacher: [
    { text: 'Dashboard', icon: <DashboardIcon /> },
    { text: 'Attendance', icon: <EventNoteIcon /> },
    { text: 'Reports', icon: <InsertChartIcon /> }
  ],
  Student: [
    { text: 'Dashboard', icon: <DashboardIcon /> },
    { text: 'Attendance', icon: <EventNoteIcon /> },
    { text: 'Support Chat', icon: <ChatIcon /> }
  ],
  Parent: [
    { text: 'Dashboard', icon: <DashboardIcon /> },
    { text: 'Child Attendance', icon: <EventNoteIcon /> },
    { text: 'Support Chat', icon: <ChatIcon /> }
  ]
};

const Sidebar = ({ role }) => {
  return (
    <Drawer variant="permanent" sx={{ width: 240, '& .MuiDrawer-paper': { width: 240, boxSizing: 'border-box' } }}>
      <Toolbar />
      <List>
        {(menuItemsByRole[role] || []).map((item) => (
          <ListItemButton key={item.text}>
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;
