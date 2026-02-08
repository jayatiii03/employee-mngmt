import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import AdminDashboard from './pages/admin/AdminDashboard';
import EmployeeManagement from './pages/admin/EmployeeManagement';
import LeaveManagement from './pages/admin/LeaveManagement';
import Analytics from './pages/admin/Analytics';
import EmployeeDashboard from './pages/employee/EmployeeDashboard';
import MyTasks from './pages/employee/MyTasks';
import MyLeaves from './pages/employee/MyLeaves';
import MyProfile from './pages/employee/MyProfile';
import './styles/global.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/admin/*" element={
            <PrivateRoute adminOnly>
              <Routes>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="employees" element={<EmployeeManagement />} />
                <Route path="leaves" element={<LeaveManagement />} />
                <Route path="analytics" element={<Analytics />} />
              </Routes>
            </PrivateRoute>
          } />

          <Route path="/employee/*" element={
            <PrivateRoute>
              <Routes>
                <Route path="dashboard" element={<EmployeeDashboard />} />
                <Route path="tasks" element={<MyTasks />} />
                <Route path="leaves" element={<MyLeaves />} />
                <Route path="profile" element={<MyProfile />} />
              </Routes>
            </PrivateRoute>
          } />

          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
