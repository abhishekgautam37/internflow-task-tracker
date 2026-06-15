import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Users, CheckSquare, CalendarDays, FileText } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalInterns: 0,
    totalTasks: 0,
    completedTasks: 0,
    pendingSubmissions: 0,
    attendanceToday: 0
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [usersRes, tasksRes, submissionsRes, attendanceRes] = await Promise.all([
        api.get('/users/stats/counts'),
        api.get('/tasks/stats/counts'),
        api.get('/submissions/stats/pending'),
        api.get('/attendance/stats/today')
      ]);

      setStats({
        totalInterns: usersRes.data.totalInterns,
        totalTasks: tasksRes.data.totalTasks,
        completedTasks: tasksRes.data.completedTasks,
        pendingSubmissions: submissionsRes.data.count,
        attendanceToday: attendanceRes.data.presentCount
      });
    } catch (error) {
      console.error('Error fetching dashboard stats', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center mt-5"><div className="spinner-border text-primary"></div></div>;

  return (
    <div>
      <h2 className="mb-4 fw-bold">Admin Dashboard</h2>
      
      <div className="row g-4 mb-4">
        <div className="col-md-6 col-lg-3">
          <div className="glass-card stat-card border-start border-primary border-4">
            <div>
              <p className="text-muted mb-1 fw-medium">Total Interns</p>
              <h3 className="fw-bold mb-0">{stats.totalInterns}</h3>
            </div>
            <div className="stat-icon bg-primary bg-opacity-10 text-primary">
              <Users size={24} />
            </div>
          </div>
        </div>
        
        <div className="col-md-6 col-lg-3">
          <div className="glass-card stat-card border-start border-info border-4">
            <div>
              <p className="text-muted mb-1 fw-medium">Total Tasks</p>
              <h3 className="fw-bold mb-0">{stats.totalTasks}</h3>
            </div>
            <div className="stat-icon bg-info bg-opacity-10 text-info">
              <CheckSquare size={24} />
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="glass-card stat-card border-start border-warning border-4">
            <div>
              <p className="text-muted mb-1 fw-medium">Pending Reviews</p>
              <h3 className="fw-bold mb-0">{stats.pendingSubmissions}</h3>
            </div>
            <div className="stat-icon bg-warning bg-opacity-10 text-warning">
              <FileText size={24} />
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="glass-card stat-card border-start border-success border-4">
            <div>
              <p className="text-muted mb-1 fw-medium">Present Today</p>
              <h3 className="fw-bold mb-0">{stats.attendanceToday}</h3>
            </div>
            <div className="stat-icon bg-success bg-opacity-10 text-success">
              <CalendarDays size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="glass-card p-4 h-100">
            <h5 className="fw-bold mb-4">Recent Activity</h5>
            <div className="alert alert-info border-0 bg-info bg-opacity-10 text-info">
              More detailed analytics and charts will appear here as data accumulates.
            </div>
            <div className="d-flex align-items-center justify-content-between p-3 border-bottom">
              <div>
                <p className="mb-0 fw-medium">Task Completion Rate</p>
                <small className="text-muted">Overall progress of assigned tasks</small>
              </div>
              <span className="badge bg-success rounded-pill px-3 py-2">
                {stats.totalTasks > 0 ? Math.round((stats.completedTasks / stats.totalTasks) * 100) : 0}%
              </span>
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="glass-card p-4 h-100 bg-primary text-white text-center d-flex flex-column justify-content-center">
            <h4 className="fw-bold mb-3">Welcome to InternFlow</h4>
            <p className="mb-4 opacity-75">Manage your interns, track attendance, and monitor task progress efficiently.</p>
            <button className="btn btn-light fw-medium" onClick={() => window.location.href='/admin/tasks'}>
              Assign New Task
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
