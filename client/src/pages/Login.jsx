import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(email, password);
    if (result.success) {
      toast.success('Login successful!');
      // Redirection is handled in App.jsx based on user role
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
          <p className="text-muted">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit}>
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
          <div className="mb-4">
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
          <button type="submit" className="btn btn-primary btn-lg w-100 fw-medium">
            Sign In
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="text-muted">
            Don't have an account? <Link to="/register" className="text-primary text-decoration-none fw-medium">Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
