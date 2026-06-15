import { useState, useEffect } from 'react';
import api from '../../services/api';
import { toast } from 'react-toastify';
import { Trash2, Search } from 'lucide-react';

const ManageInterns = () => {
  const [interns, setInterns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchInterns();
  }, []);

  const fetchInterns = async () => {
    try {
      const { data } = await api.get('/users');
      setInterns(data);
    } catch (error) {
      toast.error('Failed to fetch interns');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this intern?')) {
      try {
        await api.delete(`/users/${id}`);
        toast.success('Intern deleted successfully');
        fetchInterns();
      } catch (error) {
        toast.error('Failed to delete intern');
      }
    }
  };

  const filteredInterns = interns.filter(intern => 
    intern.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    intern.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">Manage Interns</h2>
      </div>

      <div className="glass-card p-4">
        <div className="row mb-4">
          <div className="col-md-4">
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <Search size={18} className="text-muted" />
              </span>
              <input 
                type="text" 
                className="form-control border-start-0 ps-0" 
                placeholder="Search interns..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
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
                  <th>Name</th>
                  <th>Email</th>
                  <th>Joined Date</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredInterns.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center py-4 text-muted">No interns found.</td>
                  </tr>
                ) : (
                  filteredInterns.map((intern) => (
                    <tr key={intern._id}>
                      <td>
                        <div className="d-flex align-items-center gap-3">
                          <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center fw-bold" style={{ width: '40px', height: '40px' }}>
                            {intern.name.charAt(0).toUpperCase()}
                          </div>
                          <span className="fw-medium">{intern.name}</span>
                        </div>
                      </td>
                      <td className="text-muted">{intern.email}</td>
                      <td>{new Date(intern.createdAt).toLocaleDateString()}</td>
                      <td className="text-end">
                        <button 
                          className="btn btn-light text-danger btn-sm p-2 rounded-circle"
                          onClick={() => handleDelete(intern._id)}
                          title="Delete Intern"
                        >
                          <Trash2 size={18} />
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
    </div>
  );
};

export default ManageInterns;
