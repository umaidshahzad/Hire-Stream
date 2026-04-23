🚀 HireStream - Modern Applicant Tracking System (ATS)

HireStream is a professional-grade SaaS application designed for HR teams to streamline the recruitment process. Unlike standard "to-do" apps, HireStream manages complex relational data to track jobs, candidates, and multi-stage interview pipelines.

🏗️ Technical Architecture (The PERN Stack)

This project is built using a modern decoupled architecture:
Frontend: React.js (Vite) with an external CSS modular structure.
Backend: Node.js & Express.js.
Database: MySQL (Relational) using the native mysql2 driver for high-performance Raw SQL queries.
Security: JSON Web Tokens (JWT) for session management and Bcrypt for sensitive data encryption.

🛠️ Module-by-Module Breakdown

1. Backend: The Engine (Node.js + MySQL)

The backend follows the MVC (Model-Controller) pattern, ensuring that data logic is strictly separated from business logic.

📁 Models (The Data Layer)

Uses Raw SQL Queries rather than an ORM to ensure maximum performance and total control over database interactions.
User Model: Handles recruiter registration and authentication.
Job Model: Manages job lifecycle (Open/Closed status) using complex subqueries to calculate real-time stats.
Candidate Model: Implements "Find or Create" logic to prevent duplicate candidate profiles while allowing them to apply for multiple roles.
Application Model: The bridge table connecting Candidates to Jobs, tracking the recruitment stage (Applied, Screening, Interviewing, etc.).
Stats Model: Uses SQL Aggregations (COUNT, GROUP BY) to power the HR Dashboard.

📁 Controllers (The Logic Layer)

Unified Application Flow: A single endpoint that creates a candidate profile and job application simultaneously, ensuring data integrity.
Safe Update Logic: Implements "Fetch-then-Merge" strategy to prevent overwriting existing database fields with NULL during partial updates.
📁 Security Middleware

JWT Authentication: Protects recruiter-only routes by verifying tokens in the Authorization header.
Role-Based Access Control (RBAC): Ensures only users with the recruiter role can post jobs or manage candidates.

2. Frontend: The Interface (React + Vite)

Built for speed and a clean "Enterprise SaaS" user experience.

📁 Routing & Layout

React Router v6: Utilizes <Outlet /> for nested layouts, keeping the Sidebar and Navbar persistent during navigation.
Protected Routes: A custom wrapper that intercepts unauthorized access and redirects users to the login portal.

📁 State Management & API

Axios Interceptors: A centralized Middleman that automatically attaches the JWT Bearer Token to every request. It also handles global errors (like 401 Unauthorized) to logout expired sessions automatically.

📁 UI Components

Kanban Board: A visual candidate pipeline where HR can click cards to move applicants through stages (Screening ➔ Interviewing ➔ Hired).
Responsive Dashboard: Displays real-time recruitment metrics using data-fetching hooks.

🔐 Deep Dive into Security: JWT & Bearer Tokens

What is JWT?
JSON Web Tokens are used for stateless authentication. When a recruiter logs in, the server generates a signed token containing their id and role.
Why Bearer Token?
We implement the Bearer Authentication scheme. The token is sent in the HTTP Header:
Authorization: Bearer <token>
This is safer than storing IDs in the request body because the token is digitally signed by the server and cannot be tampered with by hackers.

📊 Database Schema (ERD)

The system relies on 5 primary relational tables:
Users: Stores recruiter credentials.
Jobs: Stores job descriptions, locations, and salary ranges.
Candidates: Stores personal details (Email, Phone, LinkedIn).
Applications: Links Candidates to Jobs with a Status ENUM.
Interviews: Tracks interview dates, rounds (Technical/HR), and recruiter feedback/scores.


💡 Key Lessons Learned

Relational Integrity: Mastery of INNER JOIN and Foreign Key constraints to maintain clean data.
Stateful UI: Managing complex nested state in React to reflect real-time database changes.
Professional Workflow: Implementing .gitignore, modular CSS, and environment variables to match industry standards.
