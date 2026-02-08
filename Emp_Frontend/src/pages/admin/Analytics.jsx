import React, { useState, useEffect } from 'react';
import { getAllEmployees, getAnalytics } from '../../services/api';
import AdminSidebar from '../../components/admin/Sidebar';
import Navbar from '../../components/shared/Navbar';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import '../../styles/admin.css';

const Analytics = () => {
  const [employees, setEmployees] = useState([]);
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [empRes, analyticsRes] = await Promise.all([
        getAllEmployees(),
        getAnalytics()
      ]);
      setEmployees(empRes.data);
      setAnalytics(analyticsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82ca9d'];

  const departmentData = analytics?.departmentStats.map(item => ({
    name: item._id,
    value: item.count
  })) || [];

  const positionData = analytics?.positionStats.map(item => ({
    name: item._id,
    count: item.count
  })) || [];

  const salaryRanges = [
    { range: '0-30k', count: employees.filter(e => e.salary < 30000).length },
    { range: '30-50k', count: employees.filter(e => e.salary >= 30000 && e.salary < 50000).length },
    { range: '50-70k', count: employees.filter(e => e.salary >= 50000 && e.salary < 70000).length },
    { range: '70k+', count: employees.filter(e => e.salary >= 70000).length }
  ];

  return (
    <div className="dashboard-layout">
      <AdminSidebar />
      <div className="dashboard-content">
        <Navbar />
        
        <div className="dashboard-main">
          <h1>Analytics & Reports</h1>

          <div className="stats-grid">
            <div className="stat-card primary">
              <h3>{analytics?.totalEmployees || 0}</h3>
              <p>Total Employees</p>
            </div>
            <div className="stat-card success">
              <h3>{analytics?.departmentStats.length || 0}</h3>
              <p>Departments</p>
            </div>
            <div className="stat-card warning">
              <h3>${employees.reduce((sum, e) => sum + e.salary, 0).toLocaleString()}</h3>
              <p>Total Payroll</p>
            </div>
            <div className="stat-card info">
              <h3>${Math.round(employees.reduce((sum, e) => sum + e.salary, 0) / employees.length).toLocaleString()}</h3>
              <p>Avg Salary</p>
            </div>
          </div>

          <div className="charts-grid">
            <div className="chart-card">
              <h3>Employees by Department</h3>
              <PieChart width={400} height={300}>
                <Pie
                  data={departmentData}
                  cx={200}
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

            <div className="chart-card">
              <h3>Employees by Position</h3>
              <BarChart width={400} height={300} data={positionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#8884d8" />
              </BarChart>
            </div>

            <div className="chart-card">
              <h3>Salary Distribution</h3>
              <BarChart width={400} height={300} data={salaryRanges}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="range" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#82ca9d" />
              </BarChart>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;