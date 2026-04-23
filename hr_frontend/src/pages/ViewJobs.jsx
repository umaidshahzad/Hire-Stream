import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import '../css/ViewJobs.css';

function ViewJobs() {
    const navigate = useNavigate();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [deleteLoading, setDeleteLoading] = useState(null);

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const response = await api.get('/getjobs');
            setJobs(response.data.data || []);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load jobs');
            console.error('Fetch jobs error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (jobId) => {
        if (!window.confirm('Are you sure you want to delete this job?')) return;

        setDeleteLoading(jobId);
        try {
            await api.delete(`/deletejobs/${jobId}`);
            setJobs(jobs.filter(job => job.id !== jobId));
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to delete job');
        } finally {
            setDeleteLoading(null);
        }
    };

    const handleEdit = (jobId) => {
        navigate(`/add-job/${jobId}`);
    };

    if (loading) {
        return <div className="loading-container"><div className="loading"></div></div>;
    }

    return (
        <div className="view-jobs-container">
            <div className="view-jobs-header">
                <div>
                    <h1>Job Listings</h1>
                    <p>Manage all your active job postings</p>
                </div>
                <button className="btn-primary" onClick={() => navigate('/add-job')}>
                    ➕ Post New Job
                </button>
            </div>

            {error && <div className="error-message">{error}</div>}

            {jobs.length === 0 ? (
                <div className="empty-state">
                    <p>📋 No jobs found. Start by posting your first job!</p>
                    <button className="btn-primary" onClick={() => navigate('/add-job')}>
                        Post First Job
                    </button>
                </div>
            ) : (
                <div className="jobs-table-wrapper">
                    <table className="jobs-table">
                        <thead>
                            <tr>
                                <th>Job Title</th>
                                <th>Department</th>
                                <th>Status</th>
                                <th>Created</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {jobs.map((job) => (
                                <tr key={job.id}>
                                    <td className="job-title">
                                        <strong>{job.title}</strong>
                                    </td>
                                    <td>{job.department || 'N/A'}</td>
                                    <td>
                                        <span className={`status-badge ${job.status?.toLowerCase()}`}>
                                            {job.status || 'Active'}
                                        </span>
                                    </td>
                                    <td>
    {job.created_at && job.created_at !== "0000-00-00 00:00:00" ? (
        new Date(job.created_at).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        })
    ) : (
        <span className="text-muted">N/A</span>
    )}
</td>
                                    <td className="action-buttons">
                                        <button 
                                            className="btn-edit" 
                                            onClick={() => handleEdit(job.id)}
                                            title="Edit job"
                                        >
                                            ✏️
                                        </button>
                                        <button 
                                            className="btn-delete" 
                                            onClick={() => handleDelete(job.id)}
                                            disabled={deleteLoading === job.id}
                                            title="Delete job"
                                        >
                                            {deleteLoading === job.id ? '⏳' : '🗑️'}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default ViewJobs;
