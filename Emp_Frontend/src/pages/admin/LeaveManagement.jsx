import React, { useState, useEffect } from 'react';
import { getAllLeaves, updateLeaveStatus } from '../../services/api';
import AdminSidebar from '../../components/admin/Sidebar';
import Navbar from '../../components/shared/Navbar';
import '../../styles/admin.css';

const LeaveManagement = () => {
  const [leaves, setLeaves] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const response = await getAllLeaves();
      setLeaves(response.data);
    } catch (error) {
      console.error('Error fetching leaves:', error);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateLeaveStatus(id, status);
      fetchLeaves();
    } catch (error) {
      console.error('Error updating leave status:', error);
    }
  };

  const filteredLeaves = filter === 'all' ? leaves : leaves.filter(l => l.status === filter);

  return (
    <div className="dashboard-layout">
      <AdminSidebar />
      <div className="dashboard-content">
        <Navbar />
        
        <div className="dashboard-main">
          <div className="dashboard-header">
            <h1>Leave Management</h1>
          </div>

          <div className="filters-section">
            <button onClick={() => setFilter('all')} className={`filter-btn ${filter === 'all' ? 'active' : ''}`}>
              All ({leaves.length})
            </button>
            <button onClick={() => setFilter('pending')} className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}>
              Pending ({leaves.filter(l => l.status === 'pending').length})
            </button>
            <button onClick={() => setFilter('approved')} className={`filter-btn ${filter === 'approved' ? 'active' : ''}`}>
              Approved ({leaves.filter(l => l.status === 'approved').length})
            </button>
            <button onClick={() => setFilter('rejected')} className={`filter-btn ${filter === 'rejected' ? 'active' : ''}`}>
              Rejected ({leaves.filter(l => l.status === 'rejected').length})
            </button>
          </div>

          <div className="leaves-table">
            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Leave Type</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Days</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeaves.map(leave => (
                  <tr key={leave._id}>
                    <td>{leave.employee?.name}</td>
                    <td>{leave.employee?.email}</td>
                    <td><span className="dept-badge">{leave.employee?.department}</span></td>
                    <td><span className="leave-type-badge">{leave.leaveType}</span></td>
                    <td>{new Date(leave.startDate).toLocaleDateString()}</td>
                    <td>{new Date(leave.endDate).toLocaleDateString()}</td>
                    <td>{leave.days}</td>
                    <td>{leave.reason}</td>
                    <td><span className={`status-badge ${leave.status}`}>{leave.status}</span></td>
                    <td>
                      {leave.status === 'pending' && (
                        <>
                          <button onClick={() => handleStatusUpdate(leave._id, 'approved')} className="btn-approve">✓</button>
                          <button onClick={() => handleStatusUpdate(leave._id, 'rejected')} className="btn-reject">✗</button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaveManagement;
