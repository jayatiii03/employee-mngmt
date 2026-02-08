import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllEmployees, getAnalytics, getAllAnnouncements, createAnnouncement } from '../../services/api';
import AdminSidebar from '../../components/admin/Sidebar';
import Navbar from '../../components/shared/Navbar';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';
import '../../styles/admin.css';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [newAnnouncement, setNewAnnouncement] = useState({ title: '', message: '', priority: 'medium' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [empRes, analyticsRes, annRes] = await Promise.all([
        getAllEmployees(),
        getAnalytics(),
        getAllAnnouncements()
      ]);
      setEmployees(empRes.data);
      setAnalytics(analyticsRes.data);
      setAnnouncements(annRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAnnouncement = async (e) => {
    e.preventDefault();
    try {
      await createAnnouncement(newAnnouncement);
      setShowAnnouncementModal(false);
      setNewAnnouncement({ title: '', message: '', priority: 'medium' });
      fetchData();
    } catch (error) {
      console.error('Error creating announcement:', error);
    }
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82ca9d'];

  if (loading) {
    return (
      <div className="dashboard-layout">
        <AdminSidebar />
        <div className="dashboard-content">
          <Navbar />
          <div className="loading-container">Loading...</div>
        </div>
      </div>
    );
  }

  const positionData = analytics?.positionStats.map(item => ({
    name: item._id,
    count: item.count
  })) || [];

  const departmentData = analytics?.departmentStats.map(item => ({
    name: item._id,
    value: item.count
  })) || [];

  return (
    <div className="dashboard-layout">
      <AdminSidebar />
      <div className="dashboard-content">
        <Navbar />
        
        <div className="dashboard-main">
          <div className="dashboard-header">
            <h1>Admin Dashboard</h1>
            <button onClick={() => setShowAnnouncementModal(true)} className="btn-primary">
              📢 New Announcement
            </button>
          </div>

          <div className="stats-grid">
            <div className="stat-card primary">
              <div className="stat-icon">👥</div>
              <div className="stat-content">
                <h3>{analytics?.totalEmployees || 0}</h3>
                <p>Total Employees</p>
              </div>
            </div>

            <div className="stat-card success">
              <div className="stat-icon">🏢</div>
              <div className="stat-content">
                <h3>{analytics?.departmentStats.length || 0}</h3>
                <p>Departments</p>
              </div>
            </div>

            <div className="stat-card warning">
              <div className="stat-icon">💼</div>
              <div className="stat-content">
                <h3>{analytics?.positionStats.length || 0}</h3>
                <p>Job Positions</p>
              </div>
            </div>

            <div className="stat-card info">
              <div className="stat-icon">📊</div>
              <div className="stat-content">
                <h3>{announcements.length || 0}</h3>
                <p>Active Announcements</p>
              </div>
            </div>
          </div>

          <div className="charts-grid">
            <div className="chart-card">
              <h3>Employee Distribution by Position</h3>
              <BarChart width={500} height={300} data={positionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#8884d8" />
              </BarChart>
            </div>

            <div className="chart-card">
              <h3>Department Distribution</h3>
              <PieChart width={500} height={300}>
                <Pie
                  data={departmentData}
                  cx={250}
                  cy={150}
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {departmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </div>
          </div>

          <div className="announcements-section">
            <h3>Recent Announcements</h3>
            <div className="announcements-grid">
              {announcements.slice(0, 3).map(announcement => (
                <div key={announcement._id} className={`announcement-card ${announcement.priority}`}>
                  <h4>{announcement.title}</h4>
                  <p>{announcement.message}</p>
                  <small>{new Date(announcement.createdAt).toLocaleDateString()}</small>
                </div>
              ))}
            </div>
          </div>

          <div className="quick-actions">
            <button onClick={() => navigate('/admin/employees')} className="action-btn">
              👥 Manage Employees
            </button>
            <button onClick={() => navigate('/admin/leaves')} className="action-btn">
              📅 Leave Requests
            </button>
            <button onClick={() => navigate('/admin/analytics')} className="action-btn">
              📈 View Analytics
            </button>
          </div>
        </div>
      </div>

      {showAnnouncementModal && (
        <div className="modal-overlay" onClick={() => setShowAnnouncementModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2>Create Announcement</h2>
            <form onSubmit={handleCreateAnnouncement}>
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  value={newAnnouncement.title}
                  onChange={e => setNewAnnouncement({...newAnnouncement, title: e.target.value})}
                  required
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea
                  value={newAnnouncement.message}
                  onChange={e => setNewAnnouncement({...newAnnouncement, message: e.target.value})}
                  required
                  rows="4"
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label>Priority</label>
                <select
                  value={newAnnouncement.priority}
                  onChange={e => setNewAnnouncement({...newAnnouncement, priority: e.target.value})}
                  className="form-input"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" onClick={() => setShowAnnouncementModal(false)} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
