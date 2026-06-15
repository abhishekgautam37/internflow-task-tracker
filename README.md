# InternFlow - Full-Stack MERN Application

InternFlow is a role-based internship management system that helps organizations manage interns, track attendance, assign tasks, review submissions, and monitor progress.

## Features

**Admin Features:**
- Secure Login
- Dashboard with Real-time Statistics
- Manage Interns (View, Delete)
- Manage Tasks (Create, Assign, Delete, View Status)
- Review Task Submissions (Approve, Reject, Provide Feedback)
- View and Update Attendance Records

**Intern Features:**
- Secure Registration and Login
- Dashboard summarizing pending/completed tasks
- Mark Daily Attendance
- View Attendance History
- View Assigned Tasks and Update Status
- Submit Work (Text/Links) for Review
- Update Profile (Name, Password)

## Tech Stack
- **Frontend**: React.js (Vite), React Router v6, Axios, Bootstrap 5, Lucide-React
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Authentication**: JSON Web Tokens (JWT), bcryptjs

## Prerequisites
- Node.js installed
- MongoDB installed locally OR a MongoDB Atlas connection string

## Installation and Setup

### 1. Clone the repository (or navigate to directory)
```bash
cd "Full-Stack CRUD Application"
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create a `.env` file in the `server` directory (or use the provided one):
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

Start the backend server:
```bash
npm start
# or npm run dev for nodemon
```

### 3. Frontend Setup
Open a new terminal window:
```bash
cd client
npm install
```

Start the frontend development server:
```bash
npm run dev
```

### 4. Usage
- Navigate to `http://localhost:5173`
- Register an account. To test Admin features, select "Admin" during registration (enabled for demonstration purposes).
- Login with the newly created credentials.
- Explore the dashboards, task assignments, and attendance marking!

## Deployment Guide
- **Backend (Render / Heroku)**: Push the `server` folder. Add the `.env` variables to your hosting provider's environment settings. Set the root directory if necessary.
- **Frontend (Vercel / Netlify)**: Change the `baseURL` in `client/src/services/api.js` to point to your deployed backend URL. Push the `client` folder and run `npm run build` as the build command.

## API Documentation
Check `server/routes` and `server/controllers` for detailed implementation of REST endpoints including:
- `/api/auth/*`
- `/api/users/*`
- `/api/tasks/*`
- `/api/attendance/*`
- `/api/submissions/*`
