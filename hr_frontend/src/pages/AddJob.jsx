import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import '../css/AddJob.css';

function AddJob() {
    const navigate = useNavigate();
    const { jobId } = useParams();
    const [loading, setLoading] = useState(!!jobId);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        department: '',
        location: '',
        salary_range: '',
        status: 'active'
    });

    useEffect(() => {
        if (jobId) {
            fetchJobData();
        }
    }, [jobId]);

    const fetchJobData = async () => {
        try {
            const response = await api.get(`/getjobbyId/${jobId}`);
            setFormData(response.data.data);
        } catch (err) {
            setError('Failed to load job data');
            console.error('Fetch job error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setSubmitting(true);

        try {
            if (jobId) {
                await api.put(`/updatejobs/${jobId}`, formData);
                setSuccess('Job updated successfully!');
            } else {
                await api.post('/createjobs', formData);
                setSuccess('Job created successfully!');
            }
            setTimeout(() => navigate('/jobs'), 1500);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save job');
            console.error('Save job error:', err);
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <div className="loading-container"><div className="loading"></div></div>;
    }

    return (
        <div className="add-job-container">
            <div className="add-job-header">
                <h1>{jobId ? 'Edit Job' : 'Post New Job'}</h1>
                <p>{jobId ? 'Update job details' : 'Create a new job posting'}</p>
            </div>

            <form onSubmit={handleSubmit} className="job-form">
                {error && <div className="error-message">{error}</div>}
                {success && <div className="success-message">{success}</div>}

                <div className="form-section">
                    <h2>Job Details</h2>

                    <div className="form-group">
                        <label htmlFor="title">Job Title *</label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="e.g., Senior React Developer"
                            required
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="department">Department *</label>
                            <input
                                type="text"
                                id="department"
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                placeholder="e.g., Engineering"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="location">Location *</label>
                            <input
                                type="text"
                                id="location"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="e.g., New York, NY"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="salary_range">Salary Range</label>
                            <input
                                type="text"
                                id="salary_range"
                                name="salary_range"
                                value={formData.salary_range}
                                onChange={handleChange}
                                placeholder="e.g., $80,000 - $120,000"
                            />
                        </div>

                    </div>

                    <div className="form-group">
                        <label htmlFor="description">Job Description *</label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Enter detailed job description, responsibilities, and requirements..."
                            rows="8"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="status">Status *</label>
                        <select
                            id="status"
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            required
                        >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="closed">Closed</option>
                        </select>
                    </div>
                </div>

                <div className="form-actions">
                    <button 
                        type="button" 
                        className="btn-cancel"
                        onClick={() => navigate('/jobs')}
                    >
                        Cancel
                    </button>
                    <button 
                        type="submit" 
                        className="btn-submit"
                        disabled={submitting}
                    >
                        {submitting ? 'Saving...' : jobId ? 'Update Job' : 'Post Job'}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default AddJob;
