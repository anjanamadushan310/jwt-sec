
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import DashboardSelector from './components/DashboardSelector';
import ProtectedRoute from './components/ProtectedRoute';
import { 
    HomePage, 
    ShopOwnerDashboard, 
    FarmOwnerDashboard, 
    DeliveryGuyDashboard, 
    AdminDashboard 
} from './components/Dashboards';
import './App.css';

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [userRoles, setUserRoles] = useState([]);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const roles = JSON.parse(localStorage.getItem('roles') || '[]');
        
        if (token) {
            setIsAuthenticated(true);
            setUserRoles(roles);
        }
    }, []);

    const handleLogin = (userData) => {
        setIsAuthenticated(true);
        setUserRoles(userData.roles);
    };

    return (
        <Router>
            <div className="App">
                <Routes>
                    <Route 
                        path="/login" 
                        element={
                            isAuthenticated ? 
                            <Navigate to="/dashboard" /> : 
                            <Login onLogin={handleLogin} />
                        } 
                    />
                    
                    <Route 
                        path="/dashboard" 
                        element={
                            <ProtectedRoute>
                                <DashboardSelector userRoles={userRoles} />
                            </ProtectedRoute>
                        } 
                    />
                    
                    <Route 
                        path="/home" 
                        element={
                            <ProtectedRoute>
                                <HomePage />
                            </ProtectedRoute>
                        } 
                    />
                    
                    <Route 
                        path="/shopowner-dashboard" 
                        element={
                            <ProtectedRoute requiredRole="SHOPOWNER">
                                <ShopOwnerDashboard />
                            </ProtectedRoute>
                        } 
                    />
                    
                    <Route 
                        path="/farmowner-dashboard" 
                        element={
                            <ProtectedRoute requiredRole="FARMOWNER">
                                <FarmOwnerDashboard />
                            </ProtectedRoute>
                        } 
                    />
                    
                    <Route 
                        path="/deliveryguy-dashboard" 
                        element={
                            <ProtectedRoute requiredRole="DELIVERYGUY">
                                <DeliveryGuyDashboard />
                            </ProtectedRoute>
                        } 
                    />
                    
                    <Route 
                        path="/admin-dashboard" 
                        element={
                            <ProtectedRoute requiredRole="ADMIN">
                                <AdminDashboard />
                            </ProtectedRoute>
                        } 
                    />
                    
                    <Route path="/" element={<Navigate to="/login" />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
