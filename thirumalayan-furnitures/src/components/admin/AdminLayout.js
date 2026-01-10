import React, { useEffect } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import './Admin.css';

const AdminLayout = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

    useEffect(() => {
        const token = localStorage.getItem('adminToken');
        if (!token) {
            navigate('/admin/login');
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        navigate('/admin/login');
    };

    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <div className="admin-layout">
            <button
                className="mobile-menu-btn"
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
                {isSidebarOpen ? '✕' : '☰'}
            </button>
            <div
                className={`sidebar-overlay ${isSidebarOpen ? 'open' : ''}`}
                onClick={() => setIsSidebarOpen(false)}
            ></div>
            <aside className={`admin-sidebar ${isSidebarOpen ? 'open' : ''}`}>
                <h2>Admin Panel</h2>
                <nav>
                    <Link to="/admin/dashboard" className={isActive('/admin/dashboard')} onClick={() => setIsSidebarOpen(false)}>Dashboard</Link>
                    <Link to="/admin/works" className={isActive('/admin/works')} onClick={() => setIsSidebarOpen(false)}>Manage Works</Link>
                    <Link to="/" target="_blank" rel="noopener noreferrer">View Website</Link>
                </nav>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
            </aside>
            <main className="admin-content">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
