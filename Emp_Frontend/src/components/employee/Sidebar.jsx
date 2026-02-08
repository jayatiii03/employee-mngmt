import React from 'react';
import { NavLink } from 'react-router-dom';
import '../../styles/employee.css';
import '../../styles/sidebar.css';

const EmployeeSidebar = () => {
  const menuItems = [
    { path: '/employee/dashboard', icon: '🏠', label: 'Dashboard' },
    { path: '/employee/tasks', icon: '📝', label: 'My Tasks' },
    { path: '/employee/leaves', icon: '🏖️', label: 'My Leaves' },
    { path: '/employee/profile', icon: '👤', label: 'My Profile' },
  ];

  return (
    <aside className="sidebar employee-sidebar">
      <div className="sidebar-header">
        <h3>My Portal</h3>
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

export default EmployeeSidebar;
