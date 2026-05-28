import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ReportGenerator from './pages/ReportGenerator';
import SemanticSearch from './pages/SemanticSearch';
import ReportHistory from './pages/ReportHistory';
import ReportPreview from './pages/ReportPreview';
import AdminAnalytics from './pages/AdminAnalytics';
import { AuthProvider, useAuth } from './context/AuthContext';
import './index.css';

const ProtectedRoute = ({ children }) => {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" replace />;
};

const RoleRoute = ({ children, roles }) => {
  const { role } = useAuth();
  return roles.includes(role) ? children : <Navigate to="/dashboard" replace />;
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="generate" element={<ReportGenerator />} />
            <Route path="search" element={<RoleRoute roles={['ADMIN', 'MANAGER']}><SemanticSearch /></RoleRoute>} />
            <Route path="history" element={<ReportHistory />} />
            <Route path="preview/:id" element={<ReportPreview />} />
            <Route path="analytics" element={<RoleRoute roles={['ADMIN', 'MANAGER']}><AdminAnalytics /></RoleRoute>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
);
