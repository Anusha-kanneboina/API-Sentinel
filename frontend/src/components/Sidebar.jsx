import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';

function Sidebar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/', { replace: true });
  };

  return (
    <aside className="app-sidebar">
      <div className="sidebar-brand">
        <span className="brand-mark">A</span>
        <div>
          <strong>API Sentinel</strong>
          <small>Monitoring console</small>
        </div>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active-menu' : ''}>
          <span>▦</span> Dashboard
        </NavLink>
        <NavLink to="/apis" className={({ isActive }) => isActive ? 'active-menu' : ''}>
          <span>⌁</span> Monitored APIs
        </NavLink>
      </nav>
      <NavLink
        to="/companies"
        className={({ isActive }) => isActive ? 'active' : ''}>
        <span>🏢</span> Companies
      </NavLink>

      <div className="sidebar-footer">
        <div className="sidebar-status"><span /> Monitoring workspace</div>
        <button type="button" className="logout-button" onClick={handleLogout}>
          <span>↪</span> Sign out
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
