// src/pages/admin/EmployeeManagement.jsx
import React, { useState, useEffect } from 'react';
import { getAllEmployees, createEmployee, updateEmployee, deleteEmployee } from '../../services/api';
import AdminSidebar from '../../components/admin/Sidebar';
import Navbar from '../../components/shared/Navbar';
import EmployeeTable from '../../components/admin/EmployeeTable';
import EmployeeModal from '../../components/admin/EmployeeModal';
import EmployeeViewModal from '../../components/admin/EmployeeViewModal';
import '../../styles/admin.css';

const EmployeeManagement = () => {
  // State Management
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [positionFilter, setPositionFilter] = useState('All');
  const [sortBy, setSortBy] = useState('name');

  // Modal States
  const [showAddEditModal, setShowAddEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [viewingEmployee, setViewingEmployee] = useState(null);

  // Fetch employees on component mount
  useEffect(() => {
    fetchEmployees();
  }, []);

  // Filter and sort whenever dependencies change
  useEffect(() => {
    filterAndSortEmployees();
  }, [employees, searchTerm, departmentFilter, positionFilter, sortBy]);

  // Fetch all employees from API
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getAllEmployees();
      setEmployees(response.data);
    } catch (error) {
      console.error('Error fetching employees:', error);
      setError('Failed to load employees. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Filter and sort employees based on current filters
  const filterAndSortEmployees = () => {
    let filtered = employees.filter(emp => {
      // Search filter
      const matchesSearch = 
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.phone.includes(searchTerm);
      
      // Department filter
      const matchesDept = departmentFilter === 'All' || emp.department === departmentFilter;
      
      // Position filter
      const matchesPos = positionFilter === 'All' || emp.position === positionFilter;
      
      return matchesSearch && matchesDept && matchesPos;
    });

    // Sort filtered employees
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'department':
          return a.department.localeCompare(b.department);
        case 'salary':
          return b.salary - a.salary;
        case 'date':
          return new Date(b.createdAt) - new Date(a.createdAt);
        default:
          return 0;
      }
    });

    setFilteredEmployees(filtered);
  };

  // Handle form submission (Add or Edit)
  const handleFormSubmit = async (formData) => {
    try {
      if (editingEmployee) {
        // Update existing employee
        await updateEmployee(editingEmployee._id, formData);
        alert('✅ Employee updated successfully!');
      } else {
        // Create new employee
        await createEmployee(formData);
        alert('✅ Employee added successfully!');
      }
      
      // Close modal and refresh data
      setShowAddEditModal(false);
      setEditingEmployee(null);
      fetchEmployees();
    } catch (error) {
      console.error('Error saving employee:', error);
      const errorMessage = error.response?.data?.error || 'Failed to save employee. Please try again.';
      alert('❌ Error: ' + errorMessage);
    }
  };

  // Handle edit button click
  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setShowAddEditModal(true);
  };

  // Handle view button click
  const handleView = (employee) => {
    setViewingEmployee(employee);
    setShowViewModal(true);
  };

  // Handle delete with confirmation
  const handleDelete = async (id) => {
    const employee = employees.find(emp => emp._id === id);
    const confirmMessage = `Are you sure you want to delete ${employee?.name}?\n\nThis action cannot be undone.`;
    
    if (window.confirm(confirmMessage)) {
      try {
        await deleteEmployee(id);
        alert('✅ Employee deleted successfully!');
        fetchEmployees();
      } catch (error) {
        console.error('Error deleting employee:', error);
        alert('❌ Error: Failed to delete employee. Please try again.');
      }
    }
  };

  // Handle add new employee button
  const handleAddNew = () => {
    setEditingEmployee(null);
    setShowAddEditModal(true);
  };

  // Close modals
  const handleCloseAddEditModal = () => {
    setShowAddEditModal(false);
    setEditingEmployee(null);
  };

  const handleCloseViewModal = () => {
    setShowViewModal(false);
    setViewingEmployee(null);
  };

  // Clear all filters
  const handleClearFilters = () => {
    setSearchTerm('');
    setDepartmentFilter('All');
    setPositionFilter('All');
    setSortBy('name');
  };

  // Get unique positions for filter dropdown
  const uniquePositions = [...new Set(employees.map(emp => emp.position))].sort();

  // Check if any filters are active
  const hasActiveFilters = searchTerm || departmentFilter !== 'All' || positionFilter !== 'All' || sortBy !== 'name';

  return (
    <div className="dashboard-layout">
      <AdminSidebar />
      
      <div className="dashboard-content">
        <Navbar />
        
        <div className="dashboard-main">
          {/* Header Section */}
          <div className="dashboard-header">
            <div>
              <h1>Employee Management</h1>
              <p style={styles.subtitle}>Manage your workforce efficiently</p>
            </div>
            <button 
              onClick={handleAddNew} 
              className="btn-primary"
              style={styles.addButton}
            >
              ➕ Add New Employee
            </button>
          </div>

          {/* Error Display */}
          {error && (
            <div style={styles.errorBanner}>
              <span>⚠️ {error}</span>
              <button onClick={fetchEmployees} style={styles.retryButton}>
                Retry
              </button>
            </div>
          )}

          {/* Filters Section */}
          <div className="filters-section">
            <input
              type="text"
              placeholder="🔍 Search by name, email, phone, or position..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
              style={styles.searchInput}
            />
            
            <select 
              value={departmentFilter} 
              onChange={(e) => setDepartmentFilter(e.target.value)} 
              className="filter-select"
            >
              <option value="All">All Departments</option>
              <option value="IT">IT</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
              <option value="Marketing">Marketing</option>
              <option value="Operations">Operations</option>
              <option value="Sales">Sales</option>
            </select>

            <select 
              value={positionFilter} 
              onChange={(e) => setPositionFilter(e.target.value)} 
              className="filter-select"
            >
              <option value="All">All Positions</option>
              {uniquePositions.map(pos => (
                <option key={pos} value={pos}>{pos}</option>
              ))}
            </select>

            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)} 
              className="filter-select"
            >
              <option value="name">Name (A-Z)</option>
              <option value="department">Department</option>
              <option value="salary">Salary (High to Low)</option>
              <option value="date">Recently Added</option>
            </select>

            {hasActiveFilters && (
              <button 
                onClick={handleClearFilters} 
                style={styles.clearButton}
                className="btn-secondary"
              >
                Clear Filters
              </button>
            )}
          </div>

          {/* Results Info */}
          <div className="results-info" style={styles.resultsInfo}>
            <span>
              Showing <strong>{filteredEmployees.length}</strong> of <strong>{employees.length}</strong> employees
            </span>
            {hasActiveFilters && (
              <span style={styles.filterBadge}>
                {searchTerm && `Search: "${searchTerm}"`}
                {searchTerm && (departmentFilter !== 'All' || positionFilter !== 'All') && ' | '}
                {departmentFilter !== 'All' && `Department: ${departmentFilter}`}
                {departmentFilter !== 'All' && positionFilter !== 'All' && ' | '}
                {positionFilter !== 'All' && `Position: ${positionFilter}`}
              </span>
            )}
          </div>

          {/* Loading State */}
          {loading ? (
            <div style={styles.loadingContainer}>
              <div className="spinner"></div>
              <p>Loading employees...</p>
            </div>
          ) : filteredEmployees.length === 0 ? (
            // Empty State
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>📋</div>
              <h3>No employees found</h3>
              {hasActiveFilters ? (
                <>
                  <p>Try adjusting your search or filters</p>
                  <button onClick={handleClearFilters} className="btn-primary">
                    Clear All Filters
                  </button>
                </>
              ) : (
                <>
                  <p>Start by adding your first employee</p>
                  <button onClick={handleAddNew} className="btn-primary">
                    ➕ Add First Employee
                  </button>
                </>
              )}
            </div>
          ) : (
            // Employee Table
            <EmployeeTable
              employees={filteredEmployees}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>
      </div>

      {/* Add/Edit Employee Modal */}
      <EmployeeModal
        show={showAddEditModal}
        onClose={handleCloseAddEditModal}
        onSubmit={handleFormSubmit}
        employee={editingEmployee}
        isEditing={!!editingEmployee}
      />

      {/* View Employee Details Modal */}
      <EmployeeViewModal
        show={showViewModal}
        onClose={handleCloseViewModal}
        employee={viewingEmployee}
      />
    </div>
  );
};

// Inline styles for additional customization
const styles = {
  subtitle: {
    color: '#7f8c8d',
    margin: '0.5rem 0 0 0',
    fontSize: '0.95rem'
  },
  addButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  errorBanner: {
    background: '#ffebee',
    color: '#c62828',
    padding: '1rem 1.5rem',
    borderRadius: '8px',
    marginBottom: '1.5rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    border: '1px solid #ef5350'
  },
  retryButton: {
    background: '#c62828',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '600'
  },
  searchInput: {
    flex: 2,
    minWidth: '300px'
  },
  clearButton: {
    whiteSpace: 'nowrap'
  },
  resultsInfo: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
    marginBottom: '1.5rem'
  },
  filterBadge: {
    background: '#e3f2fd',
    color: '#1976d2',
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    fontSize: '0.85rem',
    fontWeight: '600'
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4rem 2rem',
    background: 'white',
    borderRadius: '12px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  emptyState: {
    textAlign: 'center',
    padding: '4rem 2rem',
    background: 'white',
    borderRadius: '12px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  emptyIcon: {
    fontSize: '4rem',
    marginBottom: '1rem'
  }
};

export default EmployeeManagement;