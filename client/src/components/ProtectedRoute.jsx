import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children, role }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div>Loading...</div>;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    // Redirect to their respective dashboard if they try to access the wrong role's route
    return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/intern/dashboard'} replace />;
  }

  return children;
};

export default ProtectedRoute;
