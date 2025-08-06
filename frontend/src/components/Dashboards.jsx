// src/components/HomePage.js
import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
    const roles = JSON.parse(localStorage.getItem('roles') || '[]');
    
    return (
        <div className="home-page">
            <h1>Welcome to Home Page</h1>
            <p>This is the common home page accessible to all users.</p>
            <Link to="/dashboard">Back to Dashboard Selector</Link>
        </div>
    );
};

// src/components/ShopOwnerDashboard.js
const ShopOwnerDashboard = () => {
    return (
        <div className="shop-owner-dashboard">
            <h1>Shop Owner Dashboard</h1>
            <p>Manage your shop, inventory, and orders here.</p>
            <Link to="/dashboard">Back to Dashboard Selector</Link>
        </div>
    );
};

// src/components/FarmOwnerDashboard.js
const FarmOwnerDashboard = () => {
    return (
        <div className="farm-owner-dashboard">
            <h1>Farm Owner Dashboard</h1>
            <p>Manage your farm, crops, and production here.</p>
            <Link to="/dashboard">Back to Dashboard Selector</Link>
        </div>
    );
};

// src/components/DeliveryGuyDashboard.js
const DeliveryGuyDashboard = () => {
    return (
        <div className="delivery-guy-dashboard">
            <h1>Delivery Guy Dashboard</h1>
            <p>View and manage your delivery routes and orders.</p>
            <Link to="/dashboard">Back to Dashboard Selector</Link>
        </div>
    );
};

// src/components/AdminDashboard.js
const AdminDashboard = () => {
    return (
        <div className="admin-dashboard">
            <h1>Admin Dashboard</h1>
            <p>Manage users, system settings, and oversee all operations.</p>
            <Link to="/dashboard">Back to Dashboard Selector</Link>
        </div>
    );
};

export { HomePage, ShopOwnerDashboard, FarmOwnerDashboard, DeliveryGuyDashboard, AdminDashboard };
