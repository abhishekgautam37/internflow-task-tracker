import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { ToastContainer } from 'react-toastify';
import { AuthContext } from './context/AuthContext';

// Layouts
import DashboardLayout from './layouts/DashboardLayout';

// Auth Pages
import Login from './pages/Login';
import Register from './pages/Register';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageInterns from './pages/admin/ManageInterns';
import ManageTasks from './pages/admin/ManageTasks';
import AttendanceRecords from './pages/admin/AttendanceRecords';
import ReviewSubmissions from './pages/admin/ReviewSubmissions';

// Intern Pages
import InternDashboard from './pages/intern/InternDashboard';
import MyTasks from './pages/intern/MyTasks';
import MyAttendance from './pages/intern/MyAttendance';
import Profile from './pages/intern/Profile';

// Protected Route Component
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const { user } = useContext(AuthContext);

  return (
    <Router>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        <Route path="/" element={user ? <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/intern/dashboard'} /> : <Navigate to="/login" />} />
        
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<ProtectedRoute role="admin"><DashboardLayout /></ProtectedRoute>}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="interns" element={<ManageInterns />} />
          <Route path="tasks" element={<ManageTasks />} />
          <Route path="attendance" element={<AttendanceRecords />} />
          <Route path="submissions" element={<ReviewSubmissions />} />
        </Route>

        {/* Intern Routes */}
        <Route path="/intern" element={<ProtectedRoute role="intern"><DashboardLayout /></ProtectedRoute>}>
          <Route path="dashboard" element={<InternDashboard />} />
          <Route path="tasks" element={<MyTasks />} />
          <Route path="attendance" element={<MyAttendance />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
