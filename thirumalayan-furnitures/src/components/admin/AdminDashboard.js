import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../config';
import './Admin.css';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ total_visitors: 0, total_works: 0 });
    const [visitorLogs, setVisitorLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const [statsRes, logsRes] = await Promise.all([
                fetch(`${API_BASE_URL}/api/admin/stats`),
                fetch(`${API_BASE_URL}/api/admin/visits`)
            ]);

            if (statsRes.ok) {
                const statsData = await statsRes.json();
                setStats(statsData);
            }

            if (logsRes.ok) {
                const logsData = await logsRes.json();
                setVisitorLogs(logsData);
            }
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 30000); // Poll every 30s
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="admin-dashboard fade-in">
            <h1>Dashboard</h1>

            <div className="dashboard-grid">
                <div className="dashboard-card">
                    <h3>Total Visitors</h3>
                    <p className="count">{stats.total_visitors}</p>
                </div>
                <div className="dashboard-card">
                    <h3>Total Works</h3>
                    <p className="count">{stats.total_works}</p>
                </div>
            </div>

            <div className="recent-visitors">
                <h3>Recent Visitors</h3>
                {loading ? <p>Loading...</p> : (
                    <>
                        {/* Desktop Table */}
                        <div className="table-container">
                            <table className="log-table">
                                <thead>
                                    <tr>
                                        <th>Time</th>
                                        <th>Location</th>
                                        <th>Device</th>
                                        <th>IP</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {visitorLogs.map(log => (
                                        <tr key={log.id}>
                                            <td>{new Date(log.visit_time).toLocaleString()}</td>
                                            <td>{log.location}</td>
                                            <td title={log.device}>
                                                {log.device.includes('Mobile') ? '📱 Mobile' : '💻 Desktop'}
                                            </td>
                                            <td>{log.ip_address}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Mobile Cards (Visible only on mobile via CSS) */}
                        <div className="mobile-logs">
                            {visitorLogs.map(log => (
                                <div className="log-card" key={log.id}>
                                    <div className="log-header">
                                        <span className="log-time">{new Date(log.visit_time).toLocaleTimeString()}</span>
                                        <span className="log-date">{new Date(log.visit_time).toLocaleDateString()}</span>
                                    </div>
                                    <div className="log-details">
                                        <p><strong>📍</strong> {log.location}</p>
                                        <p><strong>{log.device.includes('Mobile') ? '📱' : '💻'}</strong> {log.device.includes('Mobile') ? 'Mobile' : 'Desktop'}</p>
                                        <p className="log-ip">🌐 {log.ip_address}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
