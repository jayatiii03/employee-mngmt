import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import '../../styles/global.css';


const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h2>EMS</h2>
          <span className="role-badge">{user?.role === 'admin' ? 'Admin' : 'Employee'}</span>
        </div>
        
        <div className="navbar-right">
          <div className="navbar-date">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
          <div className="navbar-user">
            <img 
              src={user?.profilePhoto || 'https://via.placeholder.com/40'} 
              alt={user?.name}
              className="navbar-avatar"
            />
            <div className="navbar-user-info">
              <span className="navbar-username">{user?.name}</span>
              <span className="navbar-email">{user?.email}</span>
            </div>
          </div>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
