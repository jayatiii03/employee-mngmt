import React from 'react';
import '../../styles/admin.css';

const EmployeeTable = ({ employees, onEdit, onDelete, onView }) => {
  return (
    <div className="employees-table">
      <table>
        <thead>
          <tr>
            <th>Photo</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Position</th>
            <th>Salary</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan="9" style={{ textAlign: 'center', padding: '2rem' }}>
                No employees found
              </td>
            </tr>
          ) : (
            employees.map((emp) => (
              <tr key={emp._id}>
                <td>
                  <img
                    src={emp.profilePhoto || 'https://via.placeholder.com/40'}
                    alt={emp.name}
                    style={styles.avatar}
                  />
                </td>
                <td style={styles.nameCell}>
                  <strong>{emp.name}</strong>
                </td>
                <td>{emp.email}</td>
                <td>{emp.phone}</td>
                <td>
                  <span className="dept-badge">{emp.department}</span>
                </td>
                <td>{emp.position}</td>
                <td style={styles.salaryCell}>
                  ${emp.salary ? emp.salary.toLocaleString() : '0'}
                </td>
                <td>
                  <span className={`role-badge ${emp.role}`}>
                    {emp.role}
                  </span>
                </td>
                <td style={styles.actionsCell}>
                  <button
                    onClick={() => onView(emp)}
                    className="btn-view"
                    title="View Details"
                  >
                    👁️
                  </button>
                  <button
                    onClick={() => onEdit(emp)}
                    className="btn-edit"
                    title="Edit Employee"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => onDelete(emp._id)}
                    className="btn-delete"
                    title="Delete Employee"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  avatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid #e0e0e0'
  },
  nameCell: {
    fontWeight: '600',
    color: '#2c3e50'
  },
  salaryCell: {
    fontWeight: '600',
    color: '#27ae60'
  },
  actionsCell: {
    display: 'flex',
    gap: '0.5rem',
    justifyContent: 'center',
    alignItems: 'center'
  }
};

export default EmployeeTable;
