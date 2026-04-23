# HireStream - Quick Start Guide

## 🎯 What's Been Created

A complete professional HR Applicant Tracking System (ATS) frontend built with:
- ✅ React 19 with Vite
- ✅ React Router for navigation
- ✅ Axios for API communication
- ✅ Professional CSS styling (No Tailwind, no inline styles)
- ✅ JWT authentication with token interceptor
- ✅ Responsive design (Desktop, Tablet, Mobile)
- ✅ 6 main pages + components

## 📁 Project Structure

```
d:\Web Dev\HR PROJECT\
├── HR Project_Backend\      (Your Node.js backend)
└── hr_frontend\             (New React frontend)
    ├── src/
    │   ├── components/      (Navbar, Sidebar, ProtectedRoute)
    │   ├── css/            (All styling - 9 CSS files)
    │   ├── layouts/        (MainLayout with Outlet)
    │   ├── pages/          (6 pages - Login, Dashboard, etc.)
    │   ├── services/       (Axios API instance)
    │   ├── utils/          (Helper functions)
    │   ├── App.jsx         (Main routing)
    │   ├── index.css       (Global styles)
    │   └── main.jsx        (Entry point)
    ├── package.json
    └── vite.config.js
```

## 🚀 How to Run

### Step 1: Start the Backend
```bash
cd "d:\Web Dev\HR PROJECT\HR Project_Backend"
npm start
```
Backend should run on: `http://localhost:4000`

### Step 2: Start the Frontend
```bash
cd "d:\Web Dev\HR PROJECT\hr_frontend"
npm run dev
```
Frontend should run on: `http://localhost:5173`

### Step 3: Access the Application
Open your browser and go to: `http://localhost:5173`

## 📖 Pages & Features

### Public Pages (No Login Required)
1. **Login Page** - `/login`
   - Enter email and password
   - Saves JWT token to localStorage
   - Redirects to dashboard on success

2. **Public Job Application** - `/apply`
   - View all open positions
   - Apply for jobs without login
   - Fill out candidate information

### Protected Pages (Login Required)
3. **Dashboard** - `/dashboard`
   - View HR metrics and statistics
   - Application status breakdown
   - Quick stats overview

4. **Jobs Listing** - `/jobs`
   - View all job postings
   - Edit or delete jobs
   - Button to post new job

5. **Post Job** - `/add-job`
   - Create new job postings
   - Edit existing jobs (when accessed with job ID)
   - Form validation included

6. **Candidates Pipeline** - `/candidates`
   - Kanban board view
   - 6 columns: Applied, Reviewed, Shortlisted, Interviewed, Rejected, Hired
   - Click candidates to change status
   - Modal for status updates

## 🔑 Key Technical Features

### Authentication Flow
```javascript
1. User logs in with email/password
2. Backend returns JWT token
3. Token stored: localStorage.setItem('token', token)
4. User data stored: localStorage.setItem('user', userData)
5. Axios interceptor automatically adds Bearer token to all requests
6. On 401 error → clear token → redirect to login
```

### Axios API Service
**Location:** `src/services/api.js`
- Base URL: `http://localhost:4000/api`
- Auto-adds Bearer token to headers
- Handles 401 errors automatically

**Usage in Components:**
```javascript
import api from '../services/api';

// Make API calls
const response = await api.get('/getjobs');
const response = await api.post('/createjobs', data);
const response = await api.put(`/updatejobs/${id}`, data);
const response = await api.delete(`/deletejobs/${id}`);
```

### Routing Structure
```javascript
/login                  (Public)
/apply                  (Public)
/dashboard              (Protected)
/jobs                   (Protected)
/add-job                (Protected)
/add-job/:jobId         (Protected - Edit mode)
/candidates             (Protected)
```

## 🎨 UI/UX Highlights

- **Professional Design:** Navy Blue, Slate Gray, Clean White
- **Responsive:** Works on Desktop, Tablet, Mobile
- **Smooth Animations:** 0.3s transitions on all interactive elements
- **Loading States:** Spinner shown during data fetching
- **Error Messages:** Clear, user-friendly error displays
- **Success Feedback:** Confirmation messages after actions
- **Modal Dialogs:** For important interactions (e.g., change candidate status)
- **Empty States:** Helpful messages when no data available

## 📊 Pages Overview

### Login Page
- Email & password fields
- Error message display
- Loading state during authentication

### Dashboard
- 4 stat cards (Jobs, Candidates, Applications, Interviews)
- Application status breakdown (6 statuses)
- Quick stats section

### View Jobs
- Table view of all jobs
- Columns: Title, Department, Status, Created Date, Actions
- Edit & Delete buttons
- Create new job button

### Add Job Form
- Job title, department, location, salary
- Experience level dropdown
- Description textarea
- Status selector
- Form validation

### Kanban Board
- 6 columns for application statuses
- Candidate cards with name, job, email
- Click to open modal
- Change status from modal
- Badge showing count per column

### Public Apply Page
- Left panel: Job listings
- Right side: Application form
- Shows selected job details
- Candidate information form with cover letter

## 🔒 Security Features

- ✅ JWT token authentication
- ✅ Bearer token in Authorization header
- ✅ Protected routes (requires token)
- ✅ Automatic logout on 401
- ✅ Token stored in localStorage
- ✅ Form validation on client

## 🛠️ Available Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint

# Install dependencies
npm install

# Check dependencies
npm list
```

## 📋 API Integration

The frontend connects to these backend endpoints:

**Authentication:**
- `POST /login` → Returns token and user data

**Jobs:**
- `GET /getjobs` → List all jobs
- `GET /getjobbyId/:id` → Get single job
- `POST /createjobs` → Create job
- `PUT /updatejobs/:id` → Update job
- `DELETE /deletejobs/:id` → Delete job

**Candidates/Applications:**
- `POST /apply` → Create candidate
- `GET /getAllapplications` → List applications
- `PUT /applications/:id` → Update application status

**Analytics:**
- `GET /dashboard/stats` → Get statistics

## 🐛 Troubleshooting

**Issue: Server won't start**
- Ensure port 5173 is not in use
- Run `npm install` first
- Check for syntax errors in terminal

**Issue: API calls fail (CORS error)**
- Ensure backend is running on localhost:4000
- Check backend CORS configuration
- Verify baseURL in `src/services/api.js`

**Issue: Token not working**
- Clear localStorage: `localStorage.clear()`
- Log in again
- Check if token is in localStorage (DevTools)

**Issue: Page shows "No data"**
- Check backend is running
- Check network tab in DevTools
- Verify API endpoints match backend

## 📱 Responsive Breakpoints

- **Desktop:** Full layout (≥768px)
- **Tablet:** Sidebar becomes icon-only (768px-1024px)
- **Mobile:** Horizontal sidebar at bottom (<480px)

## 🎯 Next Steps

1. ✅ Frontend is ready
2. Ensure backend is running
3. Test login with your credentials
4. Create jobs and practice the workflow
5. Test public job application page

## 💡 Pro Tips

- Use browser DevTools (F12) to inspect network calls
- Check localStorage in DevTools Application tab
- Test different screen sizes with DevTools responsive mode
- Try the public `/apply` page without logging in
- Use the Kanban board to organize candidate workflow

## 📞 Support

If you encounter issues:
1. Check the terminal for error messages
2. Open DevTools (F12) and check Console
3. Check Network tab for API errors
4. Verify backend is running
5. Clear localStorage and try again

## 🎉 You're All Set!

The frontend is fully functional and ready to use. Start the backend, then the frontend, and begin using HireStream!

**Frontend:** `http://localhost:5173`  
**Backend API:** `http://localhost:4000/api`

Happy recruiting! 🚀
