import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Menu, LogOut, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Topbar = ({ toggleSidebar }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="topbar">
      <div className="d-flex align-items-center">
        <button 
          className="btn btn-light d-md-none me-3" 
          onClick={toggleSidebar}
        >
          <Menu size={24} />
        </button>
        <h5 className="mb-0 fw-semibold text-muted d-none d-sm-block">
          Welcome, {user?.name}
        </h5>
      </div>

      <div className="d-flex align-items-center gap-3">
        <div className="d-flex align-items-center gap-2">
          <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '36px', height: '36px' }}>
            <User size={20} />
          </div>
          <span className="fw-medium d-none d-md-block">{user?.role === 'admin' ? 'Administrator' : 'Intern'}</span>
        </div>
        <button 
          onClick={handleLogout}
          className="btn btn-outline-danger btn-sm d-flex align-items-center gap-2"
        >
          <LogOut size={16} />
          <span className="d-none d-sm-inline">Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Topbar;
