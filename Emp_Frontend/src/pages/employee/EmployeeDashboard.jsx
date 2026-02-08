import React, { useState, useEffect, useContext } from 'react';
import { getMyTasks, getMyLeaves, getAllAnnouncements } from '../../services/api';
import { AuthContext } from '../../context/AuthContext';
import EmployeeSidebar from '../../components/employee/Sidebar';
import Navbar from '../../components/shared/Navbar';
import '../../styles/employee.css';

const EmployeeDashboard = () => {
  const { user } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [tasksRes, leavesRes, annRes] = await Promise.all([
        getMyTasks(),
        getMyLeaves(),
        getAllAnnouncements()
      ]);
      setTasks(tasksRes.data);
      setLeaves(leavesRes.data);
      setAnnouncements(annRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const pendingTasks = tasks.filter(t => t.status !== 'completed');
  const remainingLeaves = (user?.totalLeaves || 24) - (user?.usedLeaves || 0);

  return (
    <div className="dashboard-layout">
      <EmployeeSidebar />
      <div className="dashboard-content">
        <Navbar />
        
        <div className="dashboard-main">
          <div className="welcome-section">
            <h1>Welcome back, {user?.name}! 👋</h1>
            <p>Here's what's happening today</p>
          </div>

          <div className="stats-grid">
            <div className="stat-card primary">
              <div className="stat-icon">📝</div>
              <div className="stat-content">
                <h3>{pendingTasks.length}</h3>
                <p>Pending Tasks</p>
              </div>
            </div>

            <div className="stat-card success">
              <div className="stat-icon">🏖️</div>
              <div className="stat-content">
                <h3>{remainingLeaves}</h3>
                <p>Remaining Leaves</p>
              </div>
            </div>

            <div className="stat-card warning">
              <div className="stat-icon">⏰</div>
              <div className="stat-content">
                <h3>{tasks.filter(t => t.priority === 'high').length}</h3>
                <p>High Priority</p>
              </div>
            </div>

            <div className="stat-card info">
              <div className="stat-icon">✅</div>
              <div className="stat-content">
                <h3>{tasks.filter(t => t.status === 'completed').length}</h3>
                <p>Completed Tasks</p>
              </div>
            </div>
          </div>

          <div className="dashboard-grid">
            <div className="dashboard-section">
              <h3>📢 Announcements</h3>
              <div className="announcements-list">
                {announcements.slice(0, 3).map(ann => (
                  <div key={ann._id} className={`announcement-item ${ann.priority}`}>
                    <h4>{ann.title}</h4>
                    <p>{ann.message}</p>
                    <small>{new Date(ann.createdAt).toLocaleDateString()}</small>
                  </div>
                ))}
              </div>
            </div>

            <div className="dashboard-section">
              <h3>📝 Recent Tasks</h3>
              <div className="tasks-list">
                {tasks.slice(0, 5).map(task => (
                  <div key={task._id} className="task-item">
                    <div className={`task-priority ${task.priority}`}></div>
                    <div className="task-info">
                      <h4>{task.title}</h4>
                      <p>{task.description}</p>
                      <small>Due: {new Date(task.dueDate).toLocaleDateString()}</small>
                    </div>
                    <span className={`task-status ${task.status}`}>{task.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="leave-summary">
            <h3>🏖️ Leave Summary</h3>
            <div className="leave-stats">
              <div className="leave-stat">
                <span>Total Leaves:</span>
                <strong>{user?.totalLeaves || 24}</strong>
              </div>
              <div className="leave-stat">
                <span>Used Leaves:</span>
                <strong>{user?.usedLeaves || 0}</strong>
              </div>
              <div className="leave-stat">
                <span>Remaining:</span>
                <strong>{remainingLeaves}</strong>
              </div>
            </div>
            <div className="leave-progress">
              <div className="progress-bar" style={{width: `${((user?.usedLeaves || 0) / (user?.totalLeaves || 24)) * 100}%`}}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
