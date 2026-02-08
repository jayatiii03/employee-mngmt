import React, { useState, useEffect } from 'react';
import { getMyTasks, updateTask } from '../../services/api';
import EmployeeSidebar from '../../components/employee/Sidebar';
import Navbar from '../../components/shared/Navbar';
import '../../styles/employee.css';

const MyTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await getMyTasks();
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateTask(id, { status });
      fetchTasks();
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const filteredTasks = filter === 'all' ? tasks : tasks.filter(t => t.status === filter);

  return (
    <div className="dashboard-layout">
      <EmployeeSidebar />
      <div className="dashboard-content">
        <Navbar />
        
        <div className="dashboard-main">
          <h1>My Tasks</h1>

          <div className="filters-section">
            <button onClick={() => setFilter('all')} className={`filter-btn ${filter === 'all' ? 'active' : ''}`}>
              All ({tasks.length})
            </button>
            <button onClick={() => setFilter('pending')} className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}>
              Pending ({tasks.filter(t => t.status === 'pending').length})
            </button>
            <button onClick={() => setFilter('in-progress')} className={`filter-btn ${filter === 'in-progress' ? 'active' : ''}`}>
              In Progress ({tasks.filter(t => t.status === 'in-progress').length})
            </button>
            <button onClick={() => setFilter('completed')} className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}>
              Completed ({tasks.filter(t => t.status === 'completed').length})
            </button>
          </div>

          <div className="tasks-grid">
            {filteredTasks.map(task => (
              <div key={task._id} className={`task-card ${task.priority}`}>
                <div className="task-header">
                  <h3>{task.title}</h3>
                  <span className={`priority-badge ${task.priority}`}>{task.priority}</span>
                </div>
                <p>{task.description}</p>
                <div className="task-footer">
                  <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                  <select 
                    value={task.status} 
                    onChange={(e) => handleStatusUpdate(task._id, e.target.value)}
                    className="status-select"
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyTasks;

