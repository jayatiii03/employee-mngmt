import React from 'react';

const DashboardStats = ({ stats }) => {
  return (
    <div style={styles.grid}>
      <div style={{...styles.card, ...styles.primary}}>
        <div style={styles.icon}>👥</div>
        <div style={styles.content}>
          <h3>{stats?.totalEmployees || 0}</h3>
          <p>Total Employees</p>
        </div>
      </div>

      <div style={{...styles.card, ...styles.success}}>
        <div style={styles.icon}>🏢</div>
        <div style={styles.content}>
          <h3>{stats?.totalDepartments || 0}</h3>
          <p>Departments</p>
        </div>
      </div>

      <div style={{...styles.card, ...styles.warning}}>
        <div style={styles.icon}>💼</div>
        <div style={styles.content}>
          <h3>{stats?.pendingLeaves || 0}</h3>
          <p>Pending Leaves</p>
        </div>
      </div>

      <div style={{...styles.card, ...styles.info}}>
        <div style={styles.icon}>📊</div>
        <div style={styles.content}>
          <h3>{stats?.totalTasks || 0}</h3>
          <p>Active Tasks</p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem'
  },
  card: {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '15px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    borderLeft: '4px solid transparent'
  },
  primary: { borderLeftColor: '#1e3c72' },
  success: { borderLeftColor: '#4CAF50' },
  warning: { borderLeftColor: '#ff9800' },
  info: { borderLeftColor: '#2196F3' },
  icon: {
    fontSize: '2.5rem'
  },
  content: {
    flex: 1
  }
};

export default DashboardStats;