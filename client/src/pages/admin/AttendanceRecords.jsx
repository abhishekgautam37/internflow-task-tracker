import { useState, useEffect } from 'react';
import api from '../../services/api';
import { toast } from 'react-toastify';
import { Calendar } from 'lucide-react';

const AttendanceRecords = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterDate, setFilterDate] = useState('');

  useEffect(() => {
    fetchRecords();
  }, [filterDate]);

  const fetchRecords = async () => {
    try {
      const url = filterDate ? `/attendance?date=${filterDate}` : '/attendance';
      const { data } = await api.get(url);
      setRecords(data);
    } catch (error) {
      toast.error('Failed to fetch attendance records');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.put(`/attendance/${id}`, { status: newStatus });
      toast.success('Attendance updated');
      fetchRecords();
    } catch (error) {
      toast.error('Failed to update attendance');
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">Attendance Records</h2>
      </div>

      <div className="glass-card p-4">
        <div className="row mb-4">
          <div className="col-md-4">
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <Calendar size={18} className="text-muted" />
              </span>
              <input 
                type="date" 
                className="form-control border-start-0" 
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
              />
              {filterDate && (
                <button className="btn btn-outline-secondary" onClick={() => setFilterDate('')}>Clear</button>
              )}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Intern Name</th>
                  <th>Date</th>
                  <th>Check-In Time</th>
                  <th>Remarks</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {records.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-4 text-muted">No attendance records found.</td>
                  </tr>
                ) : (
                  records.map((record) => (
                    <tr key={record._id}>
                      <td className="fw-medium">{record.userId?.name || 'Unknown'}</td>
                      <td>{record.date}</td>
                      <td>{new Date(record.checkInTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</td>
                      <td className="text-muted">{record.remarks || '-'}</td>
                      <td>
                        <span className={`badge badge-${record.status.toLowerCase()}`}>
                          {record.status}
                        </span>
                      </td>
                      <td>
                        <select 
                          className="form-select form-select-sm" 
                          value={record.status}
                          onChange={(e) => handleStatusChange(record._id, e.target.value)}
                          style={{ width: '120px' }}
                        >
                          <option value="Present">Present</option>
                          <option value="Absent">Absent</option>
                          <option value="Leave">Leave</option>
                        </select>
                      </td>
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

export default AttendanceRecords;
