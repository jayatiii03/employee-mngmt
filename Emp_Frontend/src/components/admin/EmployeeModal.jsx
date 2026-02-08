import React, { useState, useEffect } from 'react';
import '../../styles/admin.css';

const EmployeeModal = ({ 
  show, 
  onClose, 
  onSubmit, 
  employee, 
  isEditing = false 
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    department: 'IT',
    position: '',
    salary: '',
    role: 'employee',
    profilePhoto: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (employee && isEditing) {
      setFormData({
        name: employee.name || '',
        email: employee.email || '',
        password: '', // Never pre-fill password
        phone: employee.phone || '',
        department: employee.department || 'IT',
        position: employee.position || '',
        salary: employee.salary || '',
        role: employee.role || 'employee',
        profilePhoto: employee.profilePhoto || ''
      });
    } else {
      // Reset form for new employee
      setFormData({
        name: '',
        email: '',
        password: '',
        phone: '',
        department: 'IT',
        position: '',
        salary: '',
        role: 'employee',
        profilePhoto: ''
      });
    }
    setErrors({});
  }, [employee, isEditing, show]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!isEditing && !formData.password) {
      newErrors.password = 'Password is required for new employees';
    } else if (!isEditing && formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone must be 10 digits';
    }

    if (!formData.position.trim()) {
      newErrors.position = 'Position is required';
    }

    if (!formData.salary || formData.salary <= 0) {
      newErrors.salary = 'Valid salary is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // Remove password field if editing and password is empty
    const submitData = { ...formData };
    if (isEditing && !submitData.password) {
      delete submitData.password;
    }

    onSubmit(submitData);
  };

  if (!show) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content large" onClick={(e) => e.stopPropagation()}>
        <div style={styles.modalHeader}>
          <h2>{isEditing ? 'Edit Employee' : 'Add New Employee'}</h2>
          <button onClick={onClose} style={styles.closeButton}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                placeholder="John Doe"
              />
              {errors.name && <span style={styles.error}>{errors.name}</span>}
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-input"
                placeholder="john@example.com"
                disabled={isEditing} // Can't change email when editing
              />
              {errors.email && <span style={styles.error}>{errors.email}</span>}
            </div>
          </div>

          {!isEditing && (
            <div className="form-row">
              <div className="form-group">
                <label>Password *</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Minimum 6 characters"
                />
                {errors.password && <span style={styles.error}>{errors.password}</span>}
              </div>
              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="1234567890"
                  maxLength="10"
                />
                {errors.phone && <span style={styles.error}>{errors.phone}</span>}
              </div>
            </div>
          )}

          {isEditing && (
            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="form-input"
                placeholder="1234567890"
                maxLength="10"
              />
              {errors.phone && <span style={styles.error}>{errors.phone}</span>}
            </div>
          )}

          <div className="form-row">
            <div className="form-group">
              <label>Department *</label>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="form-input"
              >
                <option value="IT">IT</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
                <option value="Marketing">Marketing</option>
                <option value="Operations">Operations</option>
                <option value="Sales">Sales</option>
              </select>
            </div>

            <div className="form-group">
              <label>Position *</label>
              <input
                type="text"
                name="position"
                value={formData.position}
                onChange={handleChange}
                className="form-input"
                placeholder="Software Engineer"
              />
              {errors.position && <span style={styles.error}>{errors.position}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Annual Salary *</label>
              <input
                type="number"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                className="form-input"
                placeholder="50000"
                min="0"
              />
              {errors.salary && <span style={styles.error}>{errors.salary}</span>}
            </div>

            <div className="form-group">
              <label>Role *</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="form-input"
              >
                <option value="employee">Employee</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Profile Photo URL (Optional)</label>
            <input
              type="text"
              name="profilePhoto"
              value={formData.profilePhoto}
              onChange={handleChange}
              className="form-input"
              placeholder="https://example.com/photo.jpg"
            />
          </div>

          {formData.profilePhoto && (
            <div style={styles.previewContainer}>
              <label>Preview:</label>
              <img
                src={formData.profilePhoto}
                alt="Preview"
                style={styles.preview}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/100';
                }}
              />
            </div>
          )}

          <div className="modal-actions">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
            >
              {isEditing ? 'Update Employee' : 'Add Employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  modalHeader: {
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
    height: '40px',
    borderRadius: '50%',
    transition: 'all 0.3s ease'
  },
  error: {
    color: '#f44336',
    fontSize: '0.85rem',
    marginTop: '0.3rem',
    display: 'block'
  },
  previewContainer: {
    marginTop: '1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  },
  preview: {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '3px solid #e0e0e0'
  }
};

export default EmployeeModal;
