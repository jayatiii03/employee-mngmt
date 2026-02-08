import React from 'react';

const Schedule = () => {
  const schedule = [
    { day: 'Monday', time: '9:00 AM - 6:00 PM' },
    { day: 'Tuesday', time: '9:00 AM - 6:00 PM' },
    { day: 'Wednesday', time: '9:00 AM - 6:00 PM' },
    { day: 'Thursday', time: '9:00 AM - 6:00 PM' },
    { day: 'Friday', time: '9:00 AM - 6:00 PM' },
    { day: 'Saturday', time: 'Off' },
    { day: 'Sunday', time: 'Off' }
  ];

  return (
    <div style={styles.container}>
      <h3>Work Schedule</h3>
      {schedule.map((item, index) => (
        <div key={index} style={styles.row}>
          <span style={styles.day}>{item.day}</span>
          <span style={styles.time}>{item.time}</span>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    background: 'white',
    padding: '2rem',
    borderRadius: '15px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  row: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '0.8rem',
    borderBottom: '1px solid #dee2e6'
  },
  day: {
    fontWeight: '600',
    color: '#333'
  },
  time: {
    color: '#666'
  }
};

export default Schedule;

