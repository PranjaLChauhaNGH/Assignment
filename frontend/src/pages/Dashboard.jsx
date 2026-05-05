import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { dashboardAPI } from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const res = await dashboardAPI.getStats();
      setStats(res.data);
    } catch (error) {
      console.error('Failed to load stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div>
      <div className="page-header">
        <h1>Dashboard</h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">📋</div>
          <div className="stat-content">
            <h3>{stats?.total || 0}</h3>
            <p>Total Tasks</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">⏳</div>
          <div className="stat-content">
            <h3>{stats?.inProgress || 0}</h3>
            <p>In Progress</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">✅</div>
          <div className="stat-content">
            <h3>{stats?.done || 0}</h3>
            <p>Completed</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon red">⚠️</div>
          <div className="stat-content">
            <h3>{stats?.overdue || 0}</h3>
            <p>Overdue</p>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">📁</div>
          <div className="stat-content">
            <h3>{stats?.myProjects || 0}</h3>
            <p>My Projects</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">🔴</div>
          <div className="stat-content">
            <h3>{stats?.tasksByPriority?.urgent || 0}</h3>
            <p>Urgent</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">🟠</div>
          <div className="stat-content">
            <h3>{stats?.tasksByPriority?.high || 0}</h3>
            <p>High Priority</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">📝</div>
          <div className="stat-content">
            <h3>{stats?.createdTasks || 0}</h3>
            <p>Created by Me</p>
          </div>
        </div>
      </div>

      <div className="tasks-container">
        <div className="tasks-header">
          <h3>Recent Tasks</h3>
          <Link to="/my-tasks" className="btn btn-secondary">View All</Link>
        </div>
        <div className="task-list">
          {stats?.recentTasks?.length > 0 ? (
            stats.recentTasks.map(task => (
              <div key={task.id} className="task-item">
                <div className={`task-status ${task.status}`}></div>
                <div className="task-content">
                  <div className="task-title">{task.title}</div>
                  <div className="task-meta">
                    <span>{task.project_name}</span>
                    {task.assigned_to_name && <span>→ {task.assigned_to_name}</span>}
                  </div>
                </div>
                <span className={`badge ${task.status}`}>{task.status.replace('_', ' ')}</span>
                <span className={`badge ${task.priority}`}>{task.priority}</span>
              </div>
            ))
          ) : (
            <div className="empty-state">
              <p>No tasks yet. Create a project and add tasks to get started!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
