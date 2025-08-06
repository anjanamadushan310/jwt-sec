// src/components/DashboardSelector.js
import React from 'react';
import { useNavigate } from 'react-router-dom';

const DashboardSelector = ({ userRoles }) => {
    const navigate = useNavigate();

    const getDashboardOptions = () => {
        const options = [
            { role: 'HOME', label: 'Home Page', path: '/home' }
        ];

        if (userRoles.includes('SHOPOWNER')) {
            options.push({ role: 'SHOPOWNER', label: 'Shop Owner Dashboard', path: '/shopowner-dashboard' });
        }
        if (userRoles.includes('FARMOWNER')) {
            options.push({ role: 'FARMOWNER', label: 'Farm Owner Dashboard', path: '/farmowner-dashboard' });
        }
        if (userRoles.includes('DELIVERYGUY')) {
            options.push({ role: 'DELIVERYGUY', label: 'Delivery Guy Dashboard', path: '/deliveryguy-dashboard' });
        }
        if (userRoles.includes('ADMIN')) {
            options.push({ role: 'ADMIN', label: 'Admin Dashboard', path: '/admin-dashboard' });
        }

        return options;
    };

    const handleDashboardSelect = (path) => {
        navigate(path);
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('roles');
        localStorage.removeItem('nicNumber');
        navigate('/login');
    };

    return (
        <div className="dashboard-selector">
            <h2>Select Dashboard</h2>
            <p>NIC Number: {localStorage.getItem('nicNumber')}</p>
            <p>Your Roles: {userRoles.join(', ')}</p>
            
            <div className="dashboard-options">
                {getDashboardOptions().map((option) => (
                    <button
                        key={option.role}
                        onClick={() => handleDashboardSelect(option.path)}
                        className="dashboard-btn"
                    >
                        {option.label}
                    </button>
                ))}
            </div>
            
            <button onClick={handleLogout} className="logout-btn">
                Logout
            </button>
        </div>
    );
};

export default DashboardSelector;
