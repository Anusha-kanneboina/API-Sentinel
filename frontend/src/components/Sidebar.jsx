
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

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '▦' },
    { path: '/apis', label: 'Monitored APIs', icon: '⌁' },
    { path: '/companies', label: 'Companies', icon: '▣' },
  ];

  return (
    <aside className="app-sidebar">
      <div className="sidebar-brand">
        <span className="brand-mark">A</span>
        <div>
          <strong>API Sentinel</strong>
          <small>Monitoring console</small>
        </div>
      </div>

      <nav className="sidebar-nav" aria-label="Main navigation">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/dashboard'}
            className={({ isActive }) =>
              isActive ? 'active-menu' : ''
            }
          >
            <span className="menu-icon">{item.icon}</span>
            <span className="menu-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-status">
          <span /> Monitoring workspace
        </div>

        <button
          type="button"
          className="logout-button"
          onClick={handleLogout}
        >
          <span className="logout-icon">↪</span>
          Sign out
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
