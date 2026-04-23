import { useEffect, useState } from 'react';
import api from '../services/api';
import '../css/ApplyJob.css';

function ApplyJob() {
    const [jobs, setJobs] = useState([]);
    const [selectedJob, setSelectedJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        resume_url: '',
        cover_letter: ''
    });

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const response = await api.get('/getjobs');
            setJobs(response.data.data || []);
        } catch (err) {
            setError('Failed to load job listings');
            console.error('Fetch jobs error:', err);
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
            const candidatePayload = {
                first_name: formData.first_name,
                last_name: formData.last_name,
                email: formData.email,
                phone: formData.phone
            };

            const response = await api.post('/apply', candidatePayload);
            const candidateId = response.data.data?.id;

            if (candidateId) {
                const applicationPayload = {
                    candidate_id: candidateId,
                    job_id: selectedJob.id,
                    status: 'applied'
                };

                await api.post('/applications', applicationPayload);
                
                setSuccess('Application submitted successfully! We will review your application soon.');
                setFormData({
                    first_name: '',
                    last_name: '',
                    email: '',
                    phone: '',
                    resume_url: '',
                    cover_letter: ''
                });
                setSelectedJob(null);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to submit application');
            console.error('Application error:', err);
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <div className="loading-container"><div className="loading"></div></div>;
    }

    return (
        <div className="apply-container">
            <div className="apply-header">
                <h1>Join Our Team</h1>
                <p>Browse our open positions and apply today</p>
            </div>

            {success && <div className="success-message">{success}</div>}

            <div className="apply-layout">
                {/* Jobs List */}
                <div className="jobs-list">
                    <h2>Available Positions</h2>
                    <div className="jobs-container">
                        {jobs.length === 0 ? (
                            <div className="no-jobs">No open positions available</div>
                        ) : (
                            jobs.map((job) => (
                                <div
                                    key={job.id}
                                    className={`job-item ${selectedJob?.id === job.id ? 'active' : ''}`}
                                    onClick={() => setSelectedJob(job)}
                                >
                                    <h3>{job.title}</h3>
                                    <p className="department">{job.department}</p>
                                    <p className="location">📍 {job.location}</p>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Application Form */}
                <div className="application-form-container">
                    {selectedJob ? (
                        <form onSubmit={handleSubmit} className="application-form">
                            <div className="form-header">
                                <h2>Apply for {selectedJob.title}</h2>
                                <p>{selectedJob.department}</p>
                            </div>

                            <div className="job-details">
                                <div className="detail-item">
                                    <span className="label">Location:</span>
                                    <span>{selectedJob.location}</span>
                                </div>
                                {selectedJob.salary_range && (
                                    <div className="detail-item">
                                        <span className="label">Salary:</span>
                                        <span>{selectedJob.salary_range}</span>
                                    </div>
                                )}
                                <div className="detail-item">
                                    <span className="label">Level:</span>
                                    <span>{selectedJob.experience_level}</span>
                                </div>
                            </div>

                            {error && <div className="error-message">{error}</div>}

                            <div className="form-group">
                                <label htmlFor="first_name">First Name *</label>
                                <input
                                    type="text"
                                    id="first_name"
                                    name="first_name"
                                    value={formData.first_name}
                                    onChange={handleChange}
                                    placeholder="John"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="last_name">Last Name *</label>
                                <input
                                    type="text"
                                    id="last_name"
                                    name="last_name"
                                    value={formData.last_name}
                                    onChange={handleChange}
                                    placeholder="Doe"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email Address *</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="john@example.com"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="phone">Phone Number</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="+1 (555) 000-0000"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="cover_letter">Cover Letter</label>
                                <textarea
                                    id="cover_letter"
                                    name="cover_letter"
                                    value={formData.cover_letter}
                                    onChange={handleChange}
                                    placeholder="Tell us why you're interested in this position..."
                                    rows="6"
                                />
                            </div>

                            <button 
                                type="submit" 
                                className="btn-submit"
                                disabled={submitting}
                            >
                                {submitting ? 'Submitting...' : 'Submit Application'}
                            </button>
                        </form>
                    ) : (
                        <div className="no-selection">
                            <p>👈 Select a position to view details and apply</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ApplyJob;
