# HireStream - HR Applicant Tracking System Frontend

A professional React-based Applicant Tracking System (ATS) built with Vite, React Router, and Axios. The frontend communicates with a Node.js/MySQL backend API running on `http://localhost:4000/api`.

## 🚀 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx           # Top navigation with user info and logout
│   ├── Sidebar.jsx          # Main navigation menu
│   └── ProtectedRoute.jsx   # Route guard for authenticated pages
├── css/
│   ├── MainLayout.css       # Main layout styles
│   ├── Navbar.css           # Navbar component styles
│   ├── Sidebar.css          # Sidebar component styles
│   ├── Login.css            # Login page styles
│   ├── Dashboard.css        # Dashboard page styles
│   ├── ViewJobs.css         # Jobs listing styles
│   ├── AddJob.css           # Job form styles
│   ├── KanbanBoard.css      # Kanban board styles
│   └── ApplyJob.css         # Public job application styles
├── layouts/
│   └── MainLayout.jsx       # Main layout with outlet
├── pages/
│   ├── Login.jsx            # Authentication page
│   ├── Dashboard.jsx        # Analytics and stats dashboard
│   ├── ViewJobs.jsx         # List and manage job postings
│   ├── AddJob.jsx           # Create/edit job postings
│   ├── KanbanBoard.jsx      # Candidate pipeline (by status)
│   └── ApplyJob.jsx         # Public job application page
├── services/
│   └── api.js               # Axios instance with interceptor
├── utils/
│   └── helpers.js           # Utility functions
├── App.jsx                  # Main app with routing
├── App.css                  # App styles
├── index.css                # Global styles
└── main.jsx                 # React entry point
```

## 🎨 Design System

**Color Palette:**
- Primary (Navy Blue): `#1e3a8a`
- Secondary (Slate Gray): `#64748b`
- Light (Off-white): `#f8fafc`
- Dark (Gray): `#1f2937`
- Status Colors: Green (Success), Red (Danger), Yellow (Warning), Blue (Info)

**Typography:**
- System Font Stack for cross-platform consistency
- Font Sizes: Responsive hierarchy (1rem base)
- Font Weights: 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)

## 📋 Features

### Public Routes
- **Login Page** (`/login`): Employee/Recruiter authentication
- **Job Application** (`/apply`): Public page for candidates to apply

### Protected Routes (Requires Authentication)
- **Dashboard** (`/dashboard`): Overview of HR metrics and statistics
- **Jobs** (`/jobs`): View all job postings with edit/delete options
- **Post Job** (`/add-job`): Create new job postings
- **Edit Job** (`/add-job/:jobId`): Update existing job postings
- **Candidates** (`/candidates`): Kanban board view of candidates by application status

## 🔐 Authentication

The app uses **JWT token-based authentication**:

1. User logs in on `/login` page
2. Backend returns a JWT token
3. Token is stored in `localStorage` with key `token`
4. User data is stored in `localStorage` with key `user`
5. Axios interceptor automatically adds `Authorization: Bearer <token>` header
6. On 401 errors, token is cleared and user is redirected to login

**Token Storage:**
```javascript
localStorage.setItem('token', jwtToken);
localStorage.setItem('user', JSON.stringify(userData));
```

## 🛠️ Axios Service

**File:** `src/services/api.js`

- **Base URL:** `http://localhost:4000/api`
- **Interceptors:**
  - Request: Adds Bearer token to Authorization header
  - Response: Handles 401 errors by clearing token and redirecting to login
- **Usage:** Import and use `api` instance instead of raw axios

**Example:**
```javascript
import api from '../services/api';

// GET request
const response = await api.get('/getjobs');

// POST request
const response = await api.post('/createjobs', jobData);

// PUT request
const response = await api.put(`/updatejobs/${jobId}`, jobData);

// DELETE request
const response = await api.delete(`/deletejobs/${jobId}`);
```

## 📱 Responsive Design

- **Desktop:** Full layout with sidebar and main content
- **Tablet (768px):** Sidebar becomes icon-only
- **Mobile (480px):** Sidebar becomes horizontal navigation at bottom
- All components use responsive grid/flex layouts

## 🎯 Key Components

### Navbar
- Displays HireStream branding
- Shows current user email
- Logout button with confirmation

### Sidebar
- Navigation links to main sections
- Emoji icons for visual recognition
- Active state indication
- Responsive to different screen sizes

### MainLayout
- Combines Navbar + Sidebar
- Uses React Router `<Outlet />` for page content
- Maintains consistent layout across all protected routes

### ProtectedRoute
- Guards authenticated pages
- Redirects to login if no token
- Wraps protected route components

## 📊 Page Descriptions

### Login Page
- Email and password fields
- Error message display
- Loading state during authentication
- Stores token and user data on success

### Dashboard
- Displays statistics in card format:
  - Total jobs
  - Total candidates
  - Applications count
  - Interviews scheduled
- Application status breakdown
- Quick stats section

### View Jobs
- Table of all job postings
- Display job title, department, status, creation date
- Action buttons: Edit, Delete
- Button to post new job
- Empty state message

### Add Job
- Form to create or edit job postings
- Fields: Title, Department, Location, Salary, Experience Level, Description
- Status selector (Active/Inactive/Closed)
- Form validation
- Cancel and Submit buttons

### Kanban Board
- 6 columns: Applied, Reviewed, Shortlisted, Interviewed, Rejected, Hired
- Candidate cards with name, job title, email
- Click card to see details and change status
- Modal overlay for status updates
- Counts for each status column

### Apply Job
- Side panel with job listings
- Main area for application form
- Shows selected job details
- Candidate information form
- Cover letter textarea

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm (v8 or higher)
- Backend server running on `http://localhost:4000`

### Installation

```bash
cd hr_frontend
npm install
```

### Development

```bash
npm run dev
```

Server will start on `http://localhost:5173/`

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## 🔌 API Integration

All API calls use the Axios instance from `src/services/api.js`.

### API Endpoints Used

**Authentication:**
- `POST /login` - User login

**Jobs:**
- `GET /getjobs` - Get all jobs
- `GET /getjobbyId/:id` - Get specific job
- `POST /createjobs` - Create new job
- `PUT /updatejobs/:id` - Update job
- `DELETE /deletejobs/:id` - Delete job

**Candidates/Applications:**
- `POST /apply` - Create candidate (public)
- `GET /getAllapplications` - Get all applications
- `PUT /applications/:id` - Update application status

**Analytics:**
- `GET /dashboard/stats` - Get dashboard statistics

## 📝 Error Handling

All pages include:
- Try-catch blocks around API calls
- Error message display to users
- User-friendly error text
- Console error logging for debugging
- Fallback messages if no error details

## ♿ Accessibility Features

- Semantic HTML (form, input, button elements)
- Label associations with form inputs
- Color contrast compliance (WCAG AA)
- Keyboard navigation support
- Loading states and disabled buttons

## 🎯 UI/UX Features

- **Loading States:** Spinner animation during data fetching
- **Empty States:** Helpful messages when no data available
- **Success Messages:** Confirmation feedback after actions
- **Hover Effects:** Visual feedback on interactive elements
- **Smooth Transitions:** 0.3s ease animations
- **Modal Dialogs:** For important interactions
- **Form Validation:** Client-side validation with error display
- **Status Badges:** Color-coded status indicators

## 📦 Dependencies

- **react:** ^19.2.5 - UI library
- **react-dom:** ^19.2.5 - React DOM rendering
- **react-router-dom:** ^7.14.2 - Client-side routing
- **axios:** ^1.15.2 - HTTP client
- **vite:** ^8.0.10 - Build tool

## 🔧 Environment

- **API Base URL:** `http://localhost:4000/api`
- **Dev Server:** `http://localhost:5173`
- **Token Storage:** Browser localStorage
- **User Storage:** Browser localStorage

## 🐛 Debugging

1. Open browser DevTools (F12)
2. Check Console tab for errors
3. Check Network tab for API calls
4. Use React DevTools extension
5. Check localStorage for token and user data

## 🚦 Common Issues

**Issue: "Cannot find module 'react-router-dom'"**
- Run `npm install react-router-dom`

**Issue: API calls returning 401**
- Ensure backend is running on port 4000
- Check if token is stored in localStorage
- Verify token format (should start with "Bearer")

**Issue: Styles not applying**
- Ensure CSS files are imported
- Check file paths in imports
- Verify CSS class names in HTML

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [Axios Documentation](https://axios-http.com)
- [Vite Documentation](https://vitejs.dev)

---

**Version:** 1.0.0  
**Author:** Senior React Developer  
**Last Updated:** 2026-04-23
