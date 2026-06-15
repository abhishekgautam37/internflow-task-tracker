import { useState, useEffect, useContext } from 'react';
import api from '../../services/api';
import { AuthContext } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import { CheckCircle, Clock, FileText } from 'lucide-react';

const InternDashboard = () => {
  const { user } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [todayAttendance, setTodayAttendance] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      
      const [tasksRes, attendanceRes] = await Promise.all([
        api.get('/tasks'),
        api.get(`/attendance?date=${today}`)
      ]);

      setTasks(tasksRes.data);
      if (attendanceRes.data.length > 0) {
        setTodayAttendance(attendanceRes.data[0]);
      }
    } catch (error) {
      console.error('Error fetching data', error);
    } finally {
      setLoading(false);
    }
  };

  const markAttendance = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const { data } = await api.post('/attendance', {
        date: today,
        status: 'Present'
      });
      setTodayAttendance(data);
      toast.success('Attendance marked successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to mark attendance');
    }
  };

  const pendingTasks = tasks.filter(t => t.status !== 'Completed').length;
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;

  if (loading) return <div className="text-center mt-5"><div className="spinner-border text-primary"></div></div>;

  return (
    <div>
      <h2 className="mb-4 fw-bold">My Dashboard</h2>

      <div className="row g-4 mb-4">
        <div className="col-md-6 col-lg-4">
          <div className="glass-card p-4 text-center h-100 d-flex flex-column justify-content-center">
            <h5 className="fw-bold mb-3">Today's Attendance</h5>
            {todayAttendance ? (
              <div>
                <div className="d-inline-flex align-items-center justify-content-center bg-success bg-opacity-10 text-success rounded-circle mb-2" style={{ width: '64px', height: '64px' }}>
                  <CheckCircle size={32} />
                </div>
                <h4 className="text-success fw-bold">Marked Present</h4>
                <p className="text-muted small mb-0">at {new Date(todayAttendance.checkInTime).toLocaleTimeString()}</p>
              </div>
            ) : (
              <div>
                <p className="text-muted mb-4">You haven't marked your attendance for today yet.</p>
                <button className="btn btn-primary btn-lg w-100" onClick={markAttendance}>
                  Mark Attendance Now
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="col-md-6 col-lg-4">
          <div className="glass-card stat-card border-start border-warning border-4 h-100 flex-column align-items-start justify-content-center">
            <div className="d-flex align-items-center gap-3 mb-3">
              <div className="stat-icon bg-warning bg-opacity-10 text-warning">
                <Clock size={24} />
              </div>
              <h5 className="fw-bold mb-0">Pending Tasks</h5>
            </div>
            <h1 className="fw-bold text-dark display-4 mb-0">{pendingTasks}</h1>
            <p className="text-muted mt-2 mb-0">Tasks requiring your attention</p>
          </div>
        </div>

        <div className="col-md-6 col-lg-4">
          <div className="glass-card stat-card border-start border-success border-4 h-100 flex-column align-items-start justify-content-center">
            <div className="d-flex align-items-center gap-3 mb-3">
              <div className="stat-icon bg-success bg-opacity-10 text-success">
                <FileText size={24} />
              </div>
              <h5 className="fw-bold mb-0">Completed Tasks</h5>
            </div>
            <h1 className="fw-bold text-dark display-4 mb-0">{completedTasks}</h1>
            <p className="text-muted mt-2 mb-0">Great job on finishing these!</p>
          </div>
        </div>
      </div>

      <div className="glass-card p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h5 className="fw-bold mb-0">Recent Tasks</h5>
          <a href="/intern/tasks" className="text-primary text-decoration-none fw-medium small">View All</a>
        </div>
        <div className="list-group list-group-flush">
          {tasks.slice(0, 3).map(task => (
            <div key={task._id} className="list-group-item bg-transparent px-0 py-3 border-bottom">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="fw-semibold mb-1">{task.title}</h6>
                  <p className="text-muted small mb-0">Due: {new Date(task.dueDate).toLocaleDateString()}</p>
                </div>
                <span className={`badge badge-${task.status === 'Pending' ? 'pending' : task.status === 'In Progress' ? 'progress' : 'completed'}`}>
                  {task.status}
                </span>
              </div>
            </div>
          ))}
          {tasks.length === 0 && (
            <p className="text-muted text-center py-3">No tasks assigned yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default InternDashboard;
