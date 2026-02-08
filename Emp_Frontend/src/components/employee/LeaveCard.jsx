import React from 'react';

const LeaveCard = ({ leave }) => {
  return (
    <div style={{...styles.card, ...styles[leave.status]}}>
      <div style={styles.header}>
        <span style={styles.type}>{leave.leaveType}</span>
        <span style={styles.status}>{leave.status}</span>
      </div>
      <div style={styles.body}>
        <p><strong>From:</strong> {new Date(leave.startDate).toLocaleDateString()}</p>
        <p><strong>To:</strong> {new Date(leave.endDate).toLocaleDateString()}</p>
        <p><strong>Days:</strong> {leave.days}</p>
        <p><strong>Reason:</strong> {leave.reason}</p>
      </div>
    </div>
  );
};

const styles = {
  card: {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '12px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    borderLeft: '4px solid #2196F3'
  },
  pending: { borderLeftColor: '#ff9800' },
  approved: { borderLeftColor: '#4CAF50' },
  rejected: { borderLeftColor: '#f44336' },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '1rem'
  },
  type: {
    padding: '0.3rem 0.8rem',
    background: '#2196F3',
    color: 'white',
    borderRadius: '15px',
    fontSize: '0.85rem',
    fontWeight: '600',
    textTransform: 'capitalize'
  },
  status: {
    padding: '0.3rem 0.8rem',
    borderRadius: '15px',
    fontSize: '0.85rem',
    fontWeight: '600',
    textTransform: 'capitalize'
  },
  body: {
    color: '#666'
  }
};

export default LeaveCard;
