import React from 'react';

const AnnouncementCard = ({ announcement }) => {
  return (
    <div style={{...styles.card, ...styles[announcement.priority]}}>
      <h4>{announcement.title}</h4>
      <p>{announcement.message}</p>
      <small>{new Date(announcement.createdAt).toLocaleDateString()}</small>
    </div>
  );
};

const styles = {
  card: {
    padding: '1rem',
    borderRadius: '10px',
    borderLeft: '4px solid #2196F3',
    background: '#f8f9fa',
    marginBottom: '1rem'
  },
  high: {
    borderLeftColor: '#f44336',
    background: '#ffebee'
  },
  medium: {
    borderLeftColor: '#ff9800',
    background: '#fff3e0'
  },
  low: {
    borderLeftColor: '#4CAF50',
    background: '#e8f5e9'
  }
};

export default AnnouncementCard;