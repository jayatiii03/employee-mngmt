import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import EmployeeSidebar from '../../components/employee/Sidebar';
import Navbar from '../../components/shared/Navbar';
import '../../styles/employee.css';

const MyProfile = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="dashboard-layout">
      <EmployeeSidebar />
      <div className="dashboard-content">
        <Navbar />
        
        <div className="dashboard-main">
          <h1>My Profile</h1>

          <div className="profile-card">
            <div className="profile-header">
              <img src={user?.profilePhoto || 'https://via.placeholder.com/150'} alt={user?.name} className="profile-photo" />
              <div className="profile-info">
                <h2>{user?.name}</h2>
                <p>{user?.position}</p>
                <span className="dept-badge">{user?.department}</span>
              </div>
            </div>

            <div className="profile-details">
              <div className="detail-row">
                <span className="detail-label">Email:</span>
                <span className="detail-value">{user?.email}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Phone:</span>
                <span className="detail-value">{user?.phone}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Department:</span>
                <span className="detail-value">{user?.department}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Position:</span>
                <span className="detail-value">{user?.position}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Total Leaves:</span>
                <span className="detail-value">{user?.totalLeaves || 24}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Used Leaves:</span>
                <span className="detail-value">{user?.usedLeaves || 0}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Remaining Leaves:</span>
                <span className="detail-value">{(user?.totalLeaves || 24) - (user?.usedLeaves || 0)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;