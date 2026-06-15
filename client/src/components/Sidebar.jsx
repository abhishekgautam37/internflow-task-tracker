import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Users, 
  CheckSquare, 
  CalendarDays, 
  UserCircle,
  FileText
} from 'lucide-react';

const Sidebar = ({ isOpen }) => {
  const { user } = useContext(AuthContext);

  const adminLinks = [
    { path: '/admin/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { path: '/admin/interns', icon: <Users size={20} />, label: 'Manage Interns' },
    { path: '/admin/tasks', icon: <CheckSquare size={20} />, label: 'Manage Tasks' },
    { path: '/admin/attendance', icon: <CalendarDays size={20} />, label: 'Attendance Records' },
    { path: '/admin/submissions', icon: <FileText size={20} />, label: 'Review Submissions' },
  ];

  const internLinks = [
    { path: '/intern/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { path: '/intern/tasks', icon: <CheckSquare size={20} />, label: 'My Tasks' },
    { path: '/intern/attendance', icon: <CalendarDays size={20} />, label: 'My Attendance' },
    { path: '/intern/profile', icon: <UserCircle size={20} />, label: 'Profile' },
  ];

  const links = user?.role === 'admin' ? adminLinks : internLinks;

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="p-4 border-bottom text-center">
        <h4 className="text-primary fw-bold mb-0">InternFlow</h4>
      </div>
      <nav className="mt-4 d-flex flex-column gap-2">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            {link.icon}
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
