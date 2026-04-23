import { useNavigate, Link } from 'react-router-dom';
import '../css/Navbar.css';

function Navbar() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user')) || {};

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="navbar-brand">
                    <Link to="/"><h1>HireStream</h1></Link>
                    <p className="navbar-subtitle">HR Applicant Tracking System</p>
                </div>
                
                <div className="navbar-content">
                    <div className="navbar-user">
                        <span className="user-email">{user.email || 'User'}</span>
                        <button className="logout-btn" onClick={handleLogout}>
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
