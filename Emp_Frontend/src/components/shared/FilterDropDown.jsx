import React from 'react';

const FilterDropdown = ({ label, value, onChange, options }) => {
  return (
    <div style={styles.container}>
      {label && <label style={styles.label}>{label}</label>}
      <select value={value} onChange={onChange} style={styles.select}>
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  },
  label: {
    fontSize: '0.9rem',
    fontWeight: '600',
    color: '#333'
  },
  select: {
    padding: '0.8rem',
    border: '2px solid #dee2e6',
    borderRadius: '8px',
    fontSize: '0.95rem',
    cursor: 'pointer',
    backgroundColor: 'white'
  }
};

export default FilterDropdown;