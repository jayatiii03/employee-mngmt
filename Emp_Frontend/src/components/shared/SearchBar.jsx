import React from 'react';

const SearchBar = ({ value, onChange, placeholder = "Search..." }) => {
  return (
    <div style={styles.container}>
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={styles.input}
      />
    </div>
  );
};

const styles = {
  container: {
    width: '100%',
    maxWidth: '400px'
  },
  input: {
    width: '100%',
    padding: '0.8rem 1rem',
    border: '2px solid #dee2e6',
    borderRadius: '8px',
    fontSize: '0.95rem',
    transition: 'all 0.3s ease'
  }
};

export default SearchBar;
