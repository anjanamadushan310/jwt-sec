// src/components/ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, requiredRole = null }) => {
    const token = localStorage.getItem('token');
    const roles = JSON.parse(localStorage.getItem('roles') || '[]');

    if (!token) {
        return <Navigate to="/login" />;
    }

    if (requiredRole && !roles.includes(requiredRole)) {
        return <Navigate to="/dashboard" />;
    }

    return children;
};

export default ProtectedRoute;
