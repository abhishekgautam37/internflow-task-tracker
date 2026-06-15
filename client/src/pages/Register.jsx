import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('intern'); // Default to intern
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await register(name, email, password, role);
    if (result.success) {
      toast.success('Registration successful!');
      navigate('/');
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="glass-card auth-card">
        <div className="text-center mb-4">
          <h2 className="fw-bold text-primary">InternFlow</h2>
          <p className="text-muted">Create a new account</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label text-muted fw-medium">Full Name</label>
            <input 
              type="text" 
              className="form-control form-control-lg" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required 
              placeholder="John Doe"
            />
          </div>
          <div className="mb-3">
            <label className="form-label text-muted fw-medium">Email Address</label>
            <input 
              type="email" 
              className="form-control form-control-lg" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
              placeholder="name@example.com"
            />
          </div>
          <div className="mb-3">
            <label className="form-label text-muted fw-medium">Password</label>
            <input 
              type="password" 
              className="form-control form-control-lg" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
              placeholder="••••••••"
            />
          </div>
          <div className="mb-4">
            <label className="form-label text-muted fw-medium">Role</label>
            <select 
              className="form-select form-select-lg"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="intern">Intern</option>
              <option value="admin">Admin</option>
            </select>
            <small className="text-muted mt-1 d-block">Select Admin for demonstration purposes.</small>
          </div>
          <button type="submit" className="btn btn-primary btn-lg w-100 fw-medium">
            Register
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="text-muted">
            Already have an account? <Link to="/login" className="text-primary text-decoration-none fw-medium">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
