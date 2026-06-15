import { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import api from '../../services/api';
import { toast } from 'react-toastify';
import { UserCircle, Mail, Lock, Shield } from 'lucide-react';

const Profile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    password: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updateData = { name: formData.name };
      if (formData.password) {
        updateData.password = formData.password;
      }
      const { data } = await api.put(`/users/${user._id}`, updateData);
      
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('userInfo', JSON.stringify(updatedUser));
      
      toast.success('Profile updated successfully');
      setFormData({ ...formData, password: '' });
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <h2 className="fw-bold mb-4">My Profile</h2>

        <div className="glass-card p-4">
          <div className="d-flex align-items-center gap-4 mb-5 border-bottom pb-4">
            <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
              <UserCircle size={48} />
            </div>
            <div>
              <h4 className="fw-bold mb-1">{user?.name}</h4>
              <p className="text-muted mb-2 d-flex align-items-center gap-2">
                <Mail size={16} /> {user?.email}
              </p>
              <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 d-flex align-items-center gap-2 w-auto" style={{ width: 'fit-content' }}>
                <Shield size={14} /> {user?.role.toUpperCase()}
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <h5 className="fw-bold mb-3">Update Information</h5>
            
            <div className="mb-4">
              <label className="form-label text-muted fw-medium">Full Name</label>
              <input 
                type="text" 
                className="form-control" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label text-muted fw-medium">Email Address</label>
              <input 
                type="email" 
                className="form-control" 
                value={user?.email}
                disabled
              />
              <small className="text-muted mt-1">Email cannot be changed.</small>
            </div>

            <hr className="my-4" />

            <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
              <Lock size={20} /> Security
            </h5>
            
            <div className="mb-4">
              <label className="form-label text-muted fw-medium">New Password</label>
              <input 
                type="password" 
                className="form-control" 
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                placeholder="Leave blank to keep current password"
              />
            </div>

            <button 
              type="submit" 
              className="btn btn-primary fw-medium px-4"
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
