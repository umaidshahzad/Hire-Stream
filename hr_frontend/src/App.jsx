import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import PublicJobBoard from './pages/PublicJobBoard';
import RecruiterLogin from './pages/RecruiterLogin';
import Dashboard from './pages/Dashboard';
import ViewJobs from './pages/ViewJobs';
import AddJob from './pages/AddJob';
import KanbanBoard from './pages/KanbanBoard';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* 1. PUBLIC ROUTES */}
                <Route path="/" element={<PublicJobBoard />} />
                
                {/* Prevent logged-in recruiters from seeing the login page again */}
                <Route path="/recruiter-login" element={
                    localStorage.getItem('token') ? <Navigate to="/dashboard" replace /> : <RecruiterLogin />
                } />

                {/* 2. PROTECTED RECRUITER ROUTES (Single Group) */}
                <Route
                    element={
                        <ProtectedRoute>
                            <MainLayout />
                        </ProtectedRoute>
                    }
                >
                    {/* All these paths are now strictly protected */}
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/jobs" element={<ViewJobs />} />
                    <Route path="/add-job" element={<AddJob />} />
                    <Route path="/add-job/:jobId" element={<AddJob />} />
                    <Route path="/candidates" element={<KanbanBoard />} />
                </Route>

                {/* 3. CATCH ALL */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;