import React from 'react';
import { NavLink } from 'react-router-dom';
import '../../styles/admin.css';
import '../../styles/sidebar.css';

const AdminSidebar = () => {
  const menuItems = [
    { path: '/admin/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/admin/employees', icon: '👥', label: 'All Employees' },
    { path: '/admin/leaves', icon: '📅', label: 'Leave Management' },
    { path: '/admin/analytics', icon: '📈', label: 'Analytics' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h3>Admin Panel</h3>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default AdminSidebar;