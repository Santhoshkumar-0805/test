import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import SuperAdminDashboard from './pages/SuperAdmin/DashboardPage';
import SchoolAdminDashboard from './pages/SchoolAdmin/DashboardPage';
import TeacherDashboard from './pages/Teacher/DashboardPage';
import StudentDashboard from './pages/Student/DashboardPage';
import ParentDashboard from './pages/Parent/DashboardPage';

const theme = createTheme({ palette: { primary: { main: '#1976d2' } } });

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

const App = () => {
  const { user } = useAuth();

  return (
    <ThemeProvider theme={theme}>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<ProtectedRoute>{user?.role === 'SuperAdmin' ? <SuperAdminDashboard /> : user?.role === 'SchoolAdmin' ? <SchoolAdminDashboard /> : user?.role === 'Teacher' ? <TeacherDashboard /> : user?.role === 'Student' ? <StudentDashboard /> : <ParentDashboard />}</ProtectedRoute>} />
          <Route path="*" element={<Navigate to={user ? '/' : '/login'} replace />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;
