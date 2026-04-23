import { useEffect, useState } from 'react';
import api from '../services/api';
import '../css/Dashboard.css';

function Dashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchDashboardStats();
    }, []);

    const fetchDashboardStats = async () => {
        try {
            const response = await api.get('/dashboard/stats');
            console.log('Dashboard stats response:', response.data);
            
            // Handle both response.data and response.data.data structures
            const statsData = response.data.data || response.data;
            setStats(statsData);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load dashboard stats');
            console.error('Dashboard stats error:', err);
            
            // Fallback: try to fetch applications directly
            try {
                const appResponse = await api.get('/getAllapplications');
                console.log('All applications:', appResponse.data);
            } catch (appErr) {
                console.error('Failed to fetch applications:', appErr);
            }
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="loading-container"><div className="loading"></div></div>;
    }
//console.log(stats.totalInterviews)
    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h1>Dashboard</h1>
                <p>Welcome to HireStream. Here's an overview of your recruitment metrics.</p>
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon jobs">💼</div>
                    <div className="stat-content">
                        <p className="stat-label">Active Jobs</p>
                        <p className="stat-value">{stats?.openPositions || 0}</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon candidates">👥</div>
                    <div className="stat-content">
                        <p className="stat-label">Total Candidates</p>
                        <p className="stat-value">{stats?.totalApplications || 0}</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon applications">📋</div>
                    <div className="stat-content">
                        <p className="stat-label">Applications</p>
                        <p className="stat-value">{stats?.totalApplications || 0}</p>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon interviews">📞</div>
                    <div className="stat-content">
                        <p className="stat-label">Interviews Scheduled</p>
                        <p className="stat-value">{stats?.totalInterviews || 0}</p>
                    </div>
                </div>
            </div>

            <div className="dashboard-sections">
                <div className="section">
                    <h2>Application Status Overview</h2>
                    <div className="status-breakdown">
                        <div className="status-item">
                            <span className="status-badge applied">Applied</span>
                            <span className="status-count">{stats?.applicationsByStatus?.applied || 0}</span>
                        </div>
                        <div className="status-item">
                            <span className="status-badge reviewed">Reviewed</span>
                            <span className="status-count">{stats?.applicationsByStatus?.reviewed || 0}</span>
                        </div>
                        <div className="status-item">
                            <span className="status-badge shortlisted">Shortlisted</span>
                            <span className="status-count">{stats?.applicationsByStatus?.shortlisted || 0}</span>
                        </div>
                        <div className="status-item">
                            <span className="status-badge interviewed">Interviewed</span>
                            <span className="status-count">{stats?.applicationsByStatus?.interviewed || 0}</span>
                        </div>
                        <div className="status-item">
                            <span className="status-badge rejected">Rejected</span>
                            <span className="status-count">{stats?.applicationsByStatus?.rejected || 0}</span>
                        </div>
                        <div className="status-item">
                            <span className="status-badge hired">Hired</span>
                            <span className="status-count">{stats?.applicationsByStatus?.hired || 0}</span>
                        </div>
                    </div>
                </div>

                <div className="section">
                    <h2>Quick Stats</h2>
                    <div className="quick-stats">
                        <div className="quick-stat">
                            <p>Pending Reviews</p>
                            <p className="value">{stats?.pendingReviews || 0}</p>
                        </div>
                        <div className="quick-stat">
                            <p>Open Positions</p>
                            <p className="value">{stats?.openPositions || 0}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
