import { Navigate, useLocation } from 'react-router-dom';

function ProtectedRoute({ children }) {
    const token = localStorage.getItem('token');
    const location = useLocation();
    
    // Use a try-catch to handle null or invalid JSON in localStorage
    let user = null;
    try {
        user = JSON.parse(localStorage.getItem('user'));
    } catch (e) {
        user = null;
    }

    // 1. If NO token or NO user object, redirect to login
    if (!token || !user) {
        return <Navigate to="/recruiter-login" state={{ from: location }} replace />;
    }

    // 2. Security: If they are NOT a recruiter, send them back to the public site
    if (user.role !== 'recruiter') {
        return <Navigate to="/" replace />;
    }

    // If everything is fine, show the Dashboard/MainLayout
    return children;
}

export default ProtectedRoute;