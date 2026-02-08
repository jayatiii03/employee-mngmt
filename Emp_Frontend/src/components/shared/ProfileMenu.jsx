import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const ProfileMenu = () => {
  const [showMenu, setShowMenu] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={styles.container}>
      <div 
        style={styles.trigger}
        onClick={() => setShowMenu(!showMenu)}
      >
        <img 
          src={user?.profilePhoto || 'https://via.placeholder.com/40'} 
          alt={user?.name}
          style={styles.avatar}
        />
        <span style={styles.name}>{user?.name}</span>
      </div>

      {showMenu && (
        <div style={styles.menu}>
          <div style={styles.menuItem} onClick={() => {
            navigate(user?.role === 'admin' ? '/admin/dashboard' : '/employee/profile');
            setShowMenu(false);
          }}>
            Profile
          </div>
          <div style={styles.menuItem} onClick={handleLogout}>
            Logout
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    position: 'relative'
  },
  trigger: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    cursor: 'pointer',
    padding: '0.5rem',
    borderRadius: '8px',
    transition: 'background 0.2s ease'
  },
  avatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    border: '2px solid white',
    objectFit: 'cover'
  },
  name: {
    color: 'white',
    fontWeight: '600'
  },
  menu: {
    position: 'absolute',
    top: '100%',
    right: 0,
    marginTop: '0.5rem',
    background: 'white',
    borderRadius: '8px',
    boxShadow: '0 5px 20px rgba(0,0,0,0.2)',
    minWidth: '150px',
    zIndex: 1000
  },
  menuItem: {
    padding: '1rem',
    cursor: 'pointer',
    borderBottom: '1px solid #eee',
    transition: 'background 0.2s ease'
  }
};

export default ProfileMenu;
