import { useEffect, useState } from 'react';
import api from '../services/api';
import PublicNavbar from '../components/PublicNavbar';
import '../css/PublicJobBoard.css';

function PublicJobBoard() {
    const [jobs, setJobs] = useState([]);
    const [filteredJobs, setFilteredJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedJob, setSelectedJob] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState('');
    
    // Search and filter states
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDepartment, setSelectedDepartment] = useState('');
    const [selectedLevel, setSelectedLevel] = useState('');
    const [departments, setDepartments] = useState([]);
    const [levels, setLevels] = useState([]);
    
    // Form data
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        cover_letter: ''
    });

    useEffect(() => {
        fetchJobs();
    }, []);

    useEffect(() => {
        filterJobs();
    }, [searchTerm, selectedDepartment, selectedLevel, jobs]);

    const fetchJobs = async () => {
        try {
            const response = await api.get('/getopenjobs'); // Standard endpoint
            const jobsData = response.data.data || [];
            setJobs(jobsData);
            
            // Extract unique departments and levels for filters
            const uniqueDepts = [...new Set(jobsData.map(job => job.department).filter(Boolean))];
            const uniqueLevels = [...new Set(jobsData.map(job => job.experience_level).filter(Boolean))];
            
            setDepartments(uniqueDepts);
            setLevels(uniqueLevels);
        } catch (err) {
            setError('Failed to load available jobs');
            console.error('Fetch jobs error:', err);
        } finally {
            setLoading(false);
        }
    };

    const filterJobs = () => {
        let filtered = jobs.filter(job => {
            const matchesSearch = 
                job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                job.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                job.location?.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesDept = !selectedDepartment || job.department === selectedDepartment;
            const matchesLevel = !selectedLevel || job.experience_level === selectedLevel;
            
            return matchesSearch && matchesDept && matchesLevel;
        });
        
        setFilteredJobs(filtered);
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
            // Combined Payload for the Unified "Apply" Logic
            const applicationData = {
                ...formData,
                job_id: selectedJob.id
            };

            // This hits our unified application endpoint
            await api.post('/apply', applicationData);
            
            setSuccess('✅ Application submitted successfully! Our recruiters will reach out soon.');
            
            // Reset Form
            setFormData({
                first_name: '',
                last_name: '',
                email: '',
                phone: '',
                cover_letter: ''
            });

            // Close application panel after 3 seconds
            setTimeout(() => {
                setSelectedJob(null);
                setSuccess('');
            }, 4000);

        } catch (err) {
            setError(err.response?.data?.message || 'Failed to submit application. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <>
                <PublicNavbar />
                <div className="loading-state">
                    <div className="spinner"></div>
                    <p>Fetching latest opportunities...</p>
                </div>
            </>
        );
    }

    return (
        <div className="public-job-board-wrapper">
            <PublicNavbar />
            
            <header className="hero-section">
                <div className="hero-container">
                    <h1>Find Your Next Opportunity</h1>
                    <p>Browse open positions and join our world-class team.</p>
                </div>
            </header>

            <main className="board-main-container">
                {/* Sidebar Filters */}
                <aside className="filters-sidebar">
                    <div className="sidebar-inner">
                        <h3>Filter Jobs</h3>
                        
                        <div className="filter-group">
                            <label>Search Positions</label>
                            <input
                                type="text"
                                placeholder="e.g. Designer, Engineer..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <div className="filter-group">
                            <label>Department</label>
                            <select value={selectedDepartment} onChange={(e) => setSelectedDepartment(e.target.value)}>
                                <option value="">All Departments</option>
                                {departments.map(dept => (
                                    <option key={dept} value={dept}>{dept}</option>
                                ))}
                            </select>
                        </div>

                        <button className="reset-btn" onClick={() => {setSearchTerm(''); setSelectedDepartment('');}}>
                            Reset Filters
                        </button>
                    </div>
                </aside>

                {/* Grid for Job List and Application Form */}
                <div className="content-layout-grid">
                    
                    {/* Left: Jobs List */}
                    <section className="jobs-list-column">
                        <div className="jobs-header-section">
                            <div className="jobs-intro-text">
                                <p className="intro-emoji">✨</p>
                                <p className="intro-message">Explore {filteredJobs.length} opportunities that match your skills</p>
                            </div>
                            <h2>Available Positions ({filteredJobs.length})</h2>
                        </div>
                        {error && !selectedJob && <div className="error-box">{error}</div>}
                        
                        <div className="scrollable-jobs">
                            {filteredJobs.length === 0 ? (
                                <div className="empty-jobs">No jobs found matching your criteria.</div>
                            ) : (
                                filteredJobs.map((job) => (
                                    <div
                                        key={job.id}
                                        className={`job-item-card ${selectedJob?.id === job.id ? 'is-active' : ''}`}
                                        onClick={() => { setSelectedJob(job); setError(''); }}
                                    >
                                        <h4 className="job-item-title">{job.title}</h4>
                                        <div className="job-item-tags">
                                            <span className="tag-dept">{job.department}</span>
                                            <span className="tag-loc">📍 {job.location}</span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </section>

                    {/* Right: Application Detail & Form */}
                    <section className="detail-panel-column">
                        {selectedJob ? (
                            <div className="details-card">
                                <div className="details-header">
                                    <div className="header-text">
                                        <h2>{selectedJob.title}</h2>
                                        <span className="dept-label">{selectedJob.department}</span>
                                    </div>
                                </div>

                                <div className="quick-info-grid">
                                    <div className="info-item">
                                        <span className="info-label">Location</span>
                                        <span className="info-value">{selectedJob.location}</span>
                                    </div>
                                    <div className="info-item">
                                        <span className="info-label">Salary Range</span>
                                        <span className="info-value">{selectedJob.salary_range || "Competitive"}</span>
                                    </div>
                                    <div className="info-item">
                                        <span className="info-label">Experience</span>
                                        <span className="info-value">{selectedJob.experience_level || "Not Specified"}</span>
                                    </div>
                                </div>

                                <div className="description-box">
                                    <h4>Description</h4>
                                    <p>{selectedJob.description}</p>
                                </div>

                                {success ? (
                                    <div className="success-banner">{success}</div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="apply-form">
                                        <h3>Submit Your Application</h3>
                                        {error && <div className="error-box">{error}</div>}
                                        
                                        <div className="input-row">
                                            <div className="field">
                                                <label>First Name</label>
                                                <input name="first_name" required value={formData.first_name} onChange={handleChange} />
                                            </div>
                                            <div className="field">
                                                <label>Last Name</label>
                                                <input name="last_name" required value={formData.last_name} onChange={handleChange} />
                                            </div>
                                        </div>

                                        <div className="field">
                                            <label>Email</label>
                                            <input type="email" name="email" required value={formData.email} onChange={handleChange} />
                                        </div>

                                        <div className="field">
                                            <label>Phone</label>
                                            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} />
                                        </div>

                                        <button type="submit" className="submit-btn" disabled={submitting}>
                                            {submitting ? 'Sending...' : 'Confirm Application'}
                                        </button>
                                    </form>
                                )}
                            </div>
                        ) : (
                            <div className="select-prompt">
                                <span className="prompt-icon">🔍</span>
                                <p>Select a position from the left to view details and apply.</p>
                            </div>
                        )}
                    </section>
                </div>
            </main>
        </div>
    );
}

export default PublicJobBoard;