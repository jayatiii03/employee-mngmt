import React, { useState, useEffect } from 'react';
import { getMyLeaves, createLeave, deleteLeave } from '../../services/api';
import EmployeeSidebar from '../../components/employee/Sidebar';
import Navbar from '../../components/shared/Navbar';
import '../../styles/employee.css';

const MyLeaves = () => {
  const [leaves, setLeaves] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    reason: '',
    leaveType: 'casual',
    days: 1
  });

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const response = await getMyLeaves();
      setLeaves(response.data);
    } catch (error) {
      console.error('Error fetching leaves:', error);
    }
  };

  const calculateDays = () => {
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
      setFormData({...formData, days});
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createLeave(formData);
      setShowModal(false);
      setFormData({ startDate: '', endDate: '', reason: '', leaveType: 'casual', days: 1 });
      fetchLeaves();
    } catch (error) {
      console.error('Error creating leave:', error);
      alert('Error: ' + error.response?.data?.error);
    }
  };

  return (
    <div className="dashboard-layout">
      <EmployeeSidebar />
      <div className="dashboard-content">
        <Navbar />
        
        <div className="dashboard-main">
          <div className="dashboard-header">
            <h1>My Leaves</h1>
            <button onClick={() => setShowModal(true)} className="btn-primary">
              ➕ Apply for Leave
            </button>
          </div>

          <div className="leaves-grid">
            {leaves.map(leave => (
              <div key={leave._id} className={`leave-card ${leave.status}`}>
                <div className="leave-header">
                  <span className="leave-type">{leave.leaveType}</span>
                  <span className={`status-badge ${leave.status}`}>{leave.status}</span>
                </div>
                <div className="leave-body">
                  <p><strong>From:</strong> {new Date(leave.startDate).toLocaleDateString()}</p>
                  <p><strong>To:</strong> {new Date(leave.endDate).toLocaleDateString()}</p>
                  <p><strong>Days:</strong> {leave.days}</p>
                  <p><strong>Reason:</strong> {leave.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2>Apply for Leave</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Leave Type</label>
                <select value={formData.leaveType} onChange={e => setFormData({...formData, leaveType: e.target.value})} className="form-input">
                  <option value="sick">Sick Leave</option>
                  <option value="casual">Casual Leave</option>
                  <option value="vacation">Vacation</option>
                  <option value="personal">Personal</option>
                </select>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Start Date</label>
                  <input type="date" value={formData.startDate} onChange={e => { setFormData({...formData, startDate: e.target.value}); calculateDays(); }} required className="form-input" />
                </div>
                <div className="form-group">
                  <label>End Date</label>
                  <input type="date" value={formData.endDate} onChange={e => { setFormData({...formData, endDate: e.target.value}); calculateDays(); }} required className="form-input" />
                </div>
              </div>
              <div className="form-group">
                <label>Reason</label>
                <textarea value={formData.reason} onChange={e => setFormData({...formData, reason: e.target.value})} required rows="4" className="form-input" />
              </div>
              <p>Total Days: {formData.days}</p>
              <div className="modal-actions">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">Submit</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyLeaves;
