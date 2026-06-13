import * as FaIcons from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { BRAND_CONFIG, SIDEBAR_MENU_ITEMS } from '../utils/constants';

const Sidebar = () => {
  const { user, logout } = useAuth();

  const getInitials = (name) => {
    if (!name) return 'U';
    const names = name.split(' ');
    if (names.length > 1) {
      return (names[0][0] + names[1][0]).toUpperCase();
    }
    return name[0].toUpperCase();
  };

  const BrandIcon = FaIcons[BRAND_CONFIG.iconName] || FaIcons.FaBriefcase;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <BrandIcon className="sidebar-brand-icon" style={{ marginRight: '10px' }} /> 
          {BRAND_CONFIG.name}
        </div>
      </div>

      <div className="sidebar-menu">
        {SIDEBAR_MENU_ITEMS.map((item) => {
          const MenuItemIcon = FaIcons[item.iconName] || FaIcons.FaChartBar;
          return (
            <div key={item.id} className={`sidebar-item ${item.active ? 'active' : ''}`}>
              <MenuItemIcon className="sidebar-menu-icon" style={{ marginRight: '10px' }} /> 
              {item.label}
            </div>
          );
        })}
      </div>

      <div className="sidebar-footer">
        {user && (
          <div className="user-profile">
            <div className="avatar">
              {getInitials(user.name)}
            </div>
            <div className="user-info">
              <span className="user-name" title={user.name}>{user.name}</span>
              <span className="user-email" title={user.email}>{user.email}</span>
            </div>
          </div>
        )}
        <button className="logout-btn" onClick={logout}>
          <FaIcons.FaSignOutAlt style={{ marginRight: '10px' }} /> Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
