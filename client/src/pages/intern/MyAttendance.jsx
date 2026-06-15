import { useState, useEffect } from 'react';
import api from '../../services/api';
import { toast } from 'react-toastify';
import { Calendar, CheckCircle } from 'lucide-react';

const MyAttendance = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [markedToday, setMarkedToday] = useState(false);

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      const { data } = await api.get('/attendance');
      setRecords(data);

      const today = new Date().toISOString().split('T')[0];
      const todayRecord = data.find(r => r.date === today);
      if (todayRecord) {
        setMarkedToday(true);
      }
    } catch (error) {
      toast.error('Failed to fetch attendance records');
    } finally {
      setLoading(false);
    }
  };

  const markAttendance = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      await api.post('/attendance', {
        date: today,
        status: 'Present'
      });
      toast.success('Attendance marked for today');
      setMarkedToday(true);
      fetchAttendance();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to mark attendance');
    }
  };

  return (
    <div>
      <h2 className="fw-bold mb-4">My Attendance History</h2>

      <div className="glass-card p-4 mb-4 bg-primary text-white d-flex align-items-center justify-content-between flex-wrap gap-3">
        <div className="d-flex align-items-center gap-3">
          <div className="bg-white bg-opacity-25 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
            <Calendar size={24} />
          </div>
          <div>
            <h5 className="fw-bold mb-0">Today's Date: {new Date().toLocaleDateString()}</h5>
            <p className="mb-0 text-white-50 small">Ensure you mark your attendance daily.</p>
          </div>
        </div>
        <div>
          {markedToday ? (
            <div className="d-flex align-items-center gap-2 bg-success text-white px-4 py-2 rounded-pill fw-medium">
              <CheckCircle size={20} /> Marked Present
            </div>
          ) : (
            <button className="btn btn-light fw-bold text-primary px-4 py-2" onClick={markAttendance}>
              Mark Attendance Now
            </button>
          )}
        </div>
      </div>

      <div className="glass-card p-4">
        {loading ? (
          <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Date</th>
                  <th>Check-In Time</th>
                  <th>Status</th>
                  <th>Remarks (Admin)</th>
                </tr>
              </thead>
              <tbody>
                {records.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center py-4 text-muted">No attendance records found.</td>
                  </tr>
                ) : (
                  records.map((record) => (
                    <tr key={record._id}>
                      <td className="fw-medium">{record.date}</td>
                      <td>{new Date(record.checkInTime).toLocaleTimeString()}</td>
                      <td>
                        <span className={`badge badge-${record.status.toLowerCase()}`}>
                          {record.status}
                        </span>
                      </td>
                      <td className="text-muted">{record.remarks || '-'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyAttendance;
