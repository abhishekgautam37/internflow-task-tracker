import { useState, useEffect } from 'react';
import api from '../../services/api';
import { toast } from 'react-toastify';
import { Send } from 'lucide-react';

const MyTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTask, setSelectedTask] = useState(null);
  const [submissionText, setSubmissionText] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const { data } = await api.get('/tasks');
      setTasks(data);
    } catch (error) {
      toast.error('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await api.put(`/tasks/${id}`, { status: newStatus });
      toast.success('Task status updated');
      fetchTasks();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleSubmitWork = async (e) => {
    e.preventDefault();
    try {
      await api.post('/submissions', {
        taskId: selectedTask._id,
        submissionText
      });
      toast.success('Work submitted successfully');
      setSelectedTask(null);
      setSubmissionText('');
      fetchTasks();
    } catch (error) {
      toast.error('Failed to submit work');
    }
  };

  return (
    <div>
      <h2 className="fw-bold mb-4">My Tasks</h2>

      <div className="glass-card p-4">
        {loading ? (
          <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
        ) : (
          <div className="row g-4">
            {tasks.length === 0 ? (
              <div className="col-12 text-center py-5">
                <p className="text-muted fs-5">No tasks assigned to you yet.</p>
              </div>
            ) : (
              tasks.map(task => (
                <div key={task._id} className="col-md-6 col-xl-4">
                  <div className="card h-100 border-0 shadow-sm" style={{ borderRadius: '12px' }}>
                    <div className="card-header bg-white border-bottom-0 pt-4 pb-0 d-flex justify-content-between align-items-start">
                      <h5 className="fw-bold mb-0">{task.title}</h5>
                      <span className={`badge badge-${task.status === 'Pending' ? 'pending' : task.status === 'In Progress' ? 'progress' : 'completed'}`}>
                        {task.status}
                      </span>
                    </div>
                    <div className="card-body">
                      <p className="text-muted mb-4" style={{ fontSize: '0.9rem' }}>{task.description}</p>
                      
                      <div className="d-flex justify-content-between mb-3 small fw-medium">
                        <span className="text-muted">Due Date:</span>
                        <span className={new Date(task.dueDate) < new Date() && task.status !== 'Completed' ? 'text-danger fw-bold' : ''}>
                          {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="d-flex justify-content-between mb-4 small fw-medium">
                        <span className="text-muted">Priority:</span>
                        <span className={`text-${task.priority === 'High' ? 'danger' : task.priority === 'Medium' ? 'warning' : 'info'}`}>
                          {task.priority}
                        </span>
                      </div>

                      {task.status !== 'Completed' && (
                        <div className="mb-3">
                          <label className="form-label small text-muted">Update Status</label>
                          <select 
                            className="form-select form-select-sm"
                            value={task.status}
                            onChange={(e) => handleStatusUpdate(task._id, e.target.value)}
                          >
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                          </select>
                        </div>
                      )}
                    </div>
                    <div className="card-footer bg-light border-top-0 rounded-bottom" style={{ padding: '1rem' }}>
                      {task.status !== 'Completed' ? (
                        <button 
                          className="btn btn-primary w-100 fw-medium d-flex align-items-center justify-content-center gap-2"
                          onClick={() => setSelectedTask(task)}
                        >
                          <Send size={16} /> Submit Work
                        </button>
                      ) : (
                        <button className="btn btn-success w-100 fw-medium" disabled>
                          Completed & Submitted
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Submission Modal */}
      {selectedTask && (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg" style={{ borderRadius: '12px' }}>
              <div className="modal-header border-bottom-0 pb-0">
                <h5 className="modal-title fw-bold">Submit Work: {selectedTask.title}</h5>
                <button type="button" className="btn-close" onClick={() => setSelectedTask(null)}></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmitWork}>
                  <div className="mb-4">
                    <label className="form-label fw-medium text-muted">Submission Details / Links</label>
                    <textarea 
                      className="form-control" 
                      rows="5" 
                      required 
                      placeholder="Enter GitHub links, Google Drive links, or describe the work done..."
                      value={submissionText}
                      onChange={(e) => setSubmissionText(e.target.value)}
                    ></textarea>
                  </div>
                  <div className="d-flex justify-content-end gap-2">
                    <button type="button" className="btn btn-light" onClick={() => setSelectedTask(null)}>Cancel</button>
                    <button type="submit" className="btn btn-primary">Submit Report</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyTasks;
