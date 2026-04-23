import { Link } from 'react-router-dom';
import '../css/Sidebar.css';

function Sidebar() {
    return (
        <aside className="sidebar">
            <nav className="sidebar-nav">
                <Link to="/dashboard" className="sidebar-link">
                    <span className="sidebar-icon">📊</span>
                    <span className="sidebar-text">Dashboard</span>
                </Link>

                <Link to="/jobs" className="sidebar-link">
                    <span className="sidebar-icon">💼</span>
                    <span className="sidebar-text">Jobs</span>
                </Link>

                <Link to="/add-job" className="sidebar-link">
                    <span className="sidebar-icon">➕</span>
                    <span className="sidebar-text">Post Job</span>
                </Link>

                <Link to="/candidates" className="sidebar-link">
                    <span className="sidebar-icon">👥</span>
                    <span className="sidebar-text">Candidates</span>
                </Link>
            </nav>
        </aside>
    );
}

export default Sidebar;
