import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar'; 
import Dashboard from './pages/Dashboard';
import MenuManagement from './pages/MenuManagement';
import Orders from './pages/OrdersPOS'; 
import ManageServers from './pages/ManageServers';
import LoginPage from './pages/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  // 🚀 Check if user is authenticated (token exists in localStorage)
  const isAuthenticated = localStorage.getItem('token') !== null;

  return (
    <Router>
      <div className="flex h-screen bg-[#121212]">
        {/* ✅ Show Sidebar only if user is authenticated */}
        {isAuthenticated && <Sidebar />}
        
        <div className={`flex-1 overflow-y-auto ${!isAuthenticated ? 'w-full' : ''}`}>
          <Routes>
            {/* 🚀 Home route - redirect based on auth status */}
            <Route 
              path="/" 
              element={
                isAuthenticated ? <Dashboard /> : <Navigate to="/login" />
              } 
            />
            
            {/* 🚀 Login route - redirect to dashboard if already logged in */}
            <Route 
              path="/login" 
              element={
                isAuthenticated ? <Navigate to="/" /> : <LoginPage />
              } 
            />
            
            {/* 🚀 Protected Routes with ProtectedRoute wrapper */}
            <Route 
              path="/menu" 
              element={
                <ProtectedRoute>
                  <MenuManagement />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/orders" 
              element={
                <ProtectedRoute>
                  <Orders />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/servers" 
              element={
                <ProtectedRoute>
                  <ManageServers />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}