import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  
  // يلا ماكانش Token، رجعو لـ /login
  if (!token) {
    return <Navigate to="/login" />;
  }
  
  // يلا كان الـ Token، دوز لـ children (الصفحة اللي بغيتي)
  return children;
};

export default ProtectedRoute;