import React from 'react';
import '../../styles/admin.css';

const EmployeeViewModal = ({ show, onClose, employee }) => {
  if (!show || !employee) return null;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content large" onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <h2>Employee Details</h2>
          <button onClick={onClose} style={styles.closeButton}>×</button>
        </div>

        <div style={styles.profileSection}>
          <img
            src={employee.profilePhoto || 'https://via.placeholder.com/150'}
            alt={employee.name}
            style={styles.profilePhoto}
          />
          <div style={styles.profileInfo}>
            <h2 style={styles.name}>{employee.name}</h2>
            <p style={styles.position}>{employee.position}</p>
            <span className="dept-badge" style={styles.deptBadge}>
              {employee.department}
            </span>
            <span className={`role-badge ${employee.role}`} style={styles.roleBadge}>
              {employee.role}
            </span>
          </div>
        </div>

        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Contact Information</h3>
          <div style={styles.grid}>
            <div style={styles.field}>
              <span style={styles.label}>Email:</span>
              <span style={styles.value}>{employee.email}</span>
            </div>
            <div style={styles.field}>
              <span style={styles.label}>Phone:</span>
              <span style={styles.value}>{employee.phone}</span>
            </div>
          </div>
        </div>

        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Employment Details</h3>
          <div style={styles.grid}>
            <div style={styles.field}>
              <span style={styles.label}>Department:</span>
              <span style={styles.value}>{employee.department}</span>
            </div>
            <div style={styles.field}>
              <span style={styles.label}>Position:</span>
              <span style={styles.value}>{employee.position}</span>
            </div>
            <div style={styles.field}>
              <span style={styles.label}>Salary:</span>
              <span style={styles.value}>
                ${employee.salary ? employee.salary.toLocaleString() : '0'}
              </span>
            </div>
            <div style={styles.field}>
              <span style={styles.label}>Date of Joining:</span>
              <span style={styles.value}>
                {employee.dateOfJoining ? formatDate(employee.dateOfJoining) : 'N/A'}
              </span>
            </div>
          </div>
        </div>

        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Leave Information</h3>
          <div style={styles.grid}>
            <div style={styles.field}>
              <span style={styles.label}>Total Leaves:</span>
              <span style={styles.value}>{employee.totalLeaves || 24}</span>
            </div>
            <div style={styles.field}>
              <span style={styles.label}>Used Leaves:</span>
              <span style={styles.value}>{employee.usedLeaves || 0}</span>
            </div>
            <div style={styles.field}>
              <span style={styles.label}>Remaining Leaves:</span>
              <span style={styles.value}>
                {(employee.totalLeaves || 24) - (employee.usedLeaves || 0)}
              </span>
            </div>
            <div style={styles.field}>
              <span style={styles.label}>Status:</span>
              <span style={{
                ...styles.value,
                color: employee.isActive ? '#4CAF50' : '#f44336',
                fontWeight: '600'
              }}>
                {employee.isActive !== false ? 'Active' : 'Inactive'}
              </span>
            </div>
          </div>
        </div>

        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>System Information</h3>
          <div style={styles.grid}>
            <div style={styles.field}>
              <span style={styles.label}>Employee ID:</span>
              <span style={styles.value}>{employee._id}</span>
            </div>
            <div style={styles.field}>
              <span style={styles.label}>Created At:</span>
              <span style={styles.value}>
                {employee.createdAt ? formatDateTime(employee.createdAt) : 'N/A'}
              </span>
            </div>
            <div style={styles.field}>
              <span style={styles.label}>Last Updated:</span>
              <span style={styles.value}>
                {employee.updatedAt ? formatDateTime(employee.updatedAt) : 'N/A'}
              </span>
            </div>
          </div>
        </div>

        <div style={styles.actions}>
          <button onClick={onClose} className="btn-primary">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    paddingBottom: '1rem',
    borderBottom: '2px solid #e0e0e0'
  },
  closeButton: {
    background: 'none',
    border: 'none',
    fontSize: '2rem',
    cursor: 'pointer',
    color: '#666',
    padding: '0',
    width: '40px',
    height: '40px'
  },
  profileSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '2rem',
    marginBottom: '2rem',
    padding: '2rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderRadius: '12px',
    color: 'white'
  },
  profilePhoto: {
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '4px solid white',
    boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
  },
  profileInfo: {
    flex: 1
  },
  name: {
    fontSize: '2rem',
    margin: '0 0 0.5rem 0',
    color: 'white'
  },
  position: {
    fontSize: '1.2rem',
    margin: '0 0 1rem 0',
    opacity: 0.9
  },
  deptBadge: {
    marginRight: '0.5rem'
  },
  roleBadge: {
    display: 'inline-block'
  },
  section: {
    marginBottom: '2rem',
    padding: '1.5rem',
    background: '#f8f9fa',
    borderRadius: '8px'
  },
  sectionTitle: {
    color: '#2c3e50',
    marginBottom: '1rem',
    fontSize: '1.2rem',
    fontWeight: '600'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1rem'
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.3rem'
  },
  label: {
    color: '#666',
    fontSize: '0.9rem',
    fontWeight: '600'
  },
  value: {
    color: '#2c3e50',
    fontSize: '1rem',
    fontWeight: '500'
  },
  actions: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginTop: '2rem',
    paddingTop: '1rem',
    borderTop: '2px solid #e0e0e0'
  }
};

export default EmployeeViewModal;
