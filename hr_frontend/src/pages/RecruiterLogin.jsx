import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import '../css/RecruiterLogin.css';

function RecruiterLogin() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await api.post('/login', { email, password });
            const { token, user } = response.data;

            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));

            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please try again.');
            console.error('Login error:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="recruiter-login-container">
            <div className="login-card">
                <div className="login-header">
                    <h1 className="login-title">HireStream</h1>
                    <p className="login-subtitle">Recruiter Portal</p>
                </div>

                <form onSubmit={handleLogin} className="login-form">
                    <h2>Recruiter Login</h2>
                    <p className="login-description">Access your recruitment dashboard</p>

                    {error && <div className="error-message">{error}</div>}

                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="recruiter@company.com"
                            required
                            autoFocus
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button 
                        type="submit" 
                        className="login-btn" 
                        disabled={loading}
                    >
                        {loading ? '⏳ Logging in...' : '🔓 Login'}
                    </button>
                </form>

                <div className="login-footer">
                    <button 
                        className="back-btn"
                        onClick={() => window.location.href = '/'}
                    >
                        ← Back to Job Board
                    </button>
                    <p>Are you a candidate? <a href="/">Apply for jobs here</a></p>
                </div>
            </div>
        </div>
    );
}

export default RecruiterLogin;
