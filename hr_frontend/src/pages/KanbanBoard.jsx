import { useEffect, useState } from 'react';
import api from '../services/api';
import '../css/KanbanBoard.css';

function KanbanBoard() {
    // 1. STATE KEYS: Must match the 'key' property in the statuses array below
    const [applications, setApplications] = useState({
        applied: [],
        screening: [],
        interviewing: [],
        offer: [],
        rejected: [],
        hired: []
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedCard, setSelectedCard] = useState(null);

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const response = await api.get('/getAllapplications');
            const allApplications = response.data.data || [];
            
            // 2. GROUPING: Filters data into the state buckets based on your ENUM
            const grouped = {
                applied: allApplications.filter(a => a.status?.toLowerCase() === 'applied'),
                screening: allApplications.filter(a => a.status?.toLowerCase() === 'screening'),
                interviewing: allApplications.filter(a => a.status?.toLowerCase() === 'interviewing'),
                offer: allApplications.filter(a => a.status?.toLowerCase() === 'offer'),
                rejected: allApplications.filter(a => a.status?.toLowerCase() === 'rejected'),
                hired: allApplications.filter(a => a.status?.toLowerCase() === 'hired')
            };
            setApplications(grouped);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load applications');
            console.error('Fetch error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (applicationId, newStatus) => {
        try {
            // newStatus will be 'Applied', 'Screening', etc. (Case sensitive for your ENUM)
            await api.put(`/applications/${applicationId}`, { status: newStatus });
            setSelectedCard(null);
            fetchApplications(); // Refresh board
        } catch (err) {
            alert(err.response?.data?.message || 'Update failed');
        }
    };

    if (loading) {
        return <div className="loading-container"><div className="loading"></div></div>;
    }

    // 3. STATUS CONFIGURATION: Matches your MySQL ENUM exactly
    const statuses = [
        { key: 'applied', label: 'Applied', dbValue: 'Applied' },
        { key: 'screening', label: 'Screening', dbValue: 'Screening' },
        { key: 'interviewing', label: 'Interviewing', dbValue: 'Interviewing' },
        { key: 'offer', label: 'Offer', dbValue: 'Offer' },
        { key: 'rejected', label: 'Rejected', dbValue: 'Rejected' },
        { key: 'hired', label: 'Hired', dbValue: 'Hired' }
    ];
    console.log(applications)

    return (
        <div className="kanban-container">
            <div className="kanban-header">
                <h1>Candidate Pipeline</h1>
                <p>Manage applications through the recruitment stages</p>
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="kanban-board">
                {statuses.map((status) => (
                    <div key={status.key} className="kanban-column">
                        <div className="column-header">
                            <h2>{status.label}</h2>
                            <span className="badge">{(applications[status.key] || []).length}</span>
                        </div>

                        <div className="column-cards">
                            {/* SAFETY: Added || [] to prevent .map() on undefined */}
                            {(applications[status.key] || []).map((app) => (
                                <div key={app.id} className="card" onClick={() => setSelectedCard(app)}>
                                    <div className="card-name">{app.first_name} {app.last_name}</div>
                                    <div className="card-job">{app.title}</div>
                                    <div className="card-email">{app.email}</div>
                                </div>
                            ))}
                            {applications[status.key]?.length === 0 && (
                                <div className="empty-column">No candidates</div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal for detail view and status movement */}
            {selectedCard && (
                <div className="modal-overlay" onClick={() => setSelectedCard(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={() => setSelectedCard(null)}>✕</button>
                        
                        <h2>{selectedCard.first_name} {selectedCard.last_name}</h2>
                        <p className="modal-subtitle">Applying for: {selectedCard.title}</p>

                        <div className="modal-section">
                            <label>Contact Info</label>
                            <p>📧 {selectedCard.email}</p>
                            <p>📞 {selectedCard.phone || 'N/A'}</p>
                        </div>

                        <div className="modal-section">
                            <label>Current Stage</label>
                            <p className={`status-badge ${selectedCard.status?.toLowerCase()}`}>
                                {selectedCard.status}
                            </p>
                        </div>

                        <div className="modal-section">
                            <label>Move Candidate To:</label>
                            <div className="status-buttons">
                                {statuses.map((s) => (
                                    <button
                                        key={s.key}
                                        className={`status-btn ${s.key} ${selectedCard.status === s.dbValue ? 'active' : ''}`}
                                        onClick={() => handleStatusChange(selectedCard.id, s.dbValue)}
                                    >
                                        {s.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default KanbanBoard;