import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/PublicNavbar.css';

function PublicNavbar() {
    const navigate = useNavigate();
    const [isScrolled, setIsScrolled] = useState(false);
    
    // Check if recruiter is logged in
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const isRecruiterLoggedIn = token && user?.role === 'recruiter';

    // ✅ FIXED: Using useEffect for scroll listener (Performance Best Practice)
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };

        window.addEventListener('scroll', handleScroll);
        
        // Clean up listener when component unmounts
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`public-navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="navbar-container">
                <div className="navbar-brand" onClick={() => navigate('/')} style={{cursor: 'pointer'}}>
                    <h1 className="brand-title">HireStream</h1>
                    <p className="brand-subtitle">Find Your Dream Job</p>
                </div>
                
                {isRecruiterLoggedIn ? (
                    /* Show this if logged in */
                    <button 
                        className="recruiter-dashboard-btn"
                        onClick={() => navigate('/dashboard')}
                    >
                        📊 Go to Dashboard
                    </button>
                ) : (
                    /* Show this if NOT logged in */
                    <button 
                        className="recruiter-login-btn"
                        onClick={() => navigate('/recruiter-login')}
                        title="Login as Recruiter"
                    >
                        🔒 Recruiter Login
                    </button>
                )}
            </div>
        </nav>
    );
}

export default PublicNavbar;