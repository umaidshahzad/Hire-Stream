import axios from 'axios';

// Create axios instance with baseURL
const api = axios.create({
    baseURL: 'http://localhost:4000/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Axios Interceptor to add token to every request
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

api.interceptors.response.use(
    (response) => response,
(error) => {
    if (error.response && error.response.status === 401) {
        const currentPath = window.location.pathname;
        if (currentPath !== '/' && currentPath !== '/recruiter-login') {
            localStorage.clear();
            window.location.href = '/recruiter-login';
        }
    }
    return Promise.reject(error);
}
);

export default api;
