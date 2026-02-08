import React from 'react';

const TaskCard = ({ task, onStatusChange }) => {
  return (
    <div style={{...styles.card, ...styles[task.priority]}}>
      <div style={styles.header}>
        <h3>{task.title}</h3>
        <span style={styles.priority}>{task.priority}</span>
      </div>
      <p style={styles.description}>{task.description}</p>
      <div style={styles.footer}>
        <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
        <select 
          value={task.status} 
          onChange={(e) => onStatusChange(task._id, e.target.value)}
          style={styles.select}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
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
  high: { borderLeftColor: '#f44336' },
  medium: { borderLeftColor: '#ff9800' },
  low: { borderLeftColor: '#4CAF50' },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem'
  },
  priority: {
    padding: '0.3rem 0.8rem',
    borderRadius: '15px',
    fontSize: '0.8rem',
    fontWeight: '600',
    textTransform: 'capitalize'
  },
  description: {
    color: '#666',
    marginBottom: '1rem'
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  select: {
    padding: '0.5rem',
    border: '2px solid #dee2e6',
    borderRadius: '6px',
    fontSize: '0.85rem'
  }
};

export default TaskCard;
