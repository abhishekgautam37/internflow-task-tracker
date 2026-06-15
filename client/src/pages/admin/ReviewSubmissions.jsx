import { useState, useEffect } from 'react';
import api from '../../services/api';
import { toast } from 'react-toastify';
import { MessageSquare, Check, X } from 'lucide-react';

const ReviewSubmissions = () => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [status, setStatus] = useState('Approved');

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {
      const { data } = await api.get('/submissions');
      setSubmissions(data);
    } catch (error) {
      toast.error('Failed to fetch submissions');
    } finally {
      setLoading(false);
    }
  };

  const handleReview = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/submissions/${selectedSubmission._id}`, {
        status,
        feedback
      });
      toast.success('Submission reviewed successfully');
      setSelectedSubmission(null);
      setFeedback('');
      setStatus('Approved');
      fetchSubmissions();
    } catch (error) {
      toast.error('Failed to submit review');
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">Review Submissions</h2>
      </div>

      <div className="glass-card p-4">
        {loading ? (
          <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Task Title</th>
                  <th>Intern Name</th>
                  <th>Submitted At</th>
                  <th>Status</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {submissions.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-4 text-muted">No submissions found.</td>
                  </tr>
                ) : (
                  submissions.map((sub) => (
                    <tr key={sub._id}>
                      <td className="fw-medium">{sub.taskId?.title || 'Unknown Task'}</td>
                      <td>{sub.userId?.name || 'Unknown Intern'}</td>
                      <td>{new Date(sub.submittedAt).toLocaleDateString()}</td>
                      <td>
                        <span className={`badge bg-${sub.status === 'Approved' ? 'success' : sub.status === 'Rejected' ? 'danger' : 'warning text-dark'}`}>
                          {sub.status}
                        </span>
                      </td>
                      <td className="text-end">
                        <button 
                          className="btn btn-sm btn-outline-primary fw-medium"
                          onClick={() => {
                            setSelectedSubmission(sub);
                            setFeedback(sub.feedback || '');
                            setStatus(sub.status !== 'Pending Review' ? sub.status : 'Approved');
                          }}
                        >
                          Review
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Review Modal */}
      {selectedSubmission && (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg" style={{ borderRadius: '12px' }}>
              <div className="modal-header border-bottom-0 pb-0">
                <h5 className="modal-title fw-bold">Review Submission: {selectedSubmission.taskId?.title}</h5>
                <button type="button" className="btn-close" onClick={() => setSelectedSubmission(null)}></button>
              </div>
              <div className="modal-body">
                <div className="mb-4 p-3 bg-light rounded border">
                  <h6 className="fw-bold text-muted mb-2">Intern's Submission:</h6>
                  <p className="mb-0" style={{ whiteSpace: 'pre-wrap' }}>{selectedSubmission.submissionText}</p>
                </div>

                <form onSubmit={handleReview}>
                  <div className="mb-4">
                    <label className="form-label fw-medium text-muted">Decision</label>
                    <div className="d-flex gap-3">
                      <div className="form-check">
                        <input className="form-check-input" type="radio" name="status" id="approve" value="Approved" checked={status === 'Approved'} onChange={(e) => setStatus(e.target.value)} />
                        <label className="form-check-label text-success fw-medium d-flex align-items-center gap-1" htmlFor="approve">
                          <Check size={16} /> Approve
                        </label>
                      </div>
                      <div className="form-check">
                        <input className="form-check-input" type="radio" name="status" id="reject" value="Rejected" checked={status === 'Rejected'} onChange={(e) => setStatus(e.target.value)} />
                        <label className="form-check-label text-danger fw-medium d-flex align-items-center gap-1" htmlFor="reject">
                          <X size={16} /> Reject
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-medium text-muted d-flex align-items-center gap-2">
                      <MessageSquare size={18} /> Provide Feedback
                    </label>
                    <textarea 
                      className="form-control" 
                      rows="4" 
                      placeholder="Great job! / Needs improvement on..."
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      required
                    ></textarea>
                  </div>

                  <div className="d-flex justify-content-end gap-2">
                    <button type="button" className="btn btn-light" onClick={() => setSelectedSubmission(null)}>Cancel</button>
                    <button type="submit" className="btn btn-primary">Submit Review</button>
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

export default ReviewSubmissions;
