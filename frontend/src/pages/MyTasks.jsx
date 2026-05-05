import { useState, useEffect } from 'react';
import { projectsAPI, tasksAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const MyTasks = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState('all');
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    loadProjects();
  }, []);

  useEffect(() => {
    if (selectedProject === 'all') {
      loadAllTasks();
    } else {
      loadTasksForProject(selectedProject);
    }
  }, [selectedProject, statusFilter]);

  const loadProjects = async () => {
    try {
      const res = await projectsAPI.getAll();
      setProjects(res.data);
    } catch (error) {
      console.error('Failed to load projects:', error);
    }
  };

  const loadAllTasks = async () => {
    setLoading(true);
    try {
      const allTasks = [];
      for (const project of projects) {
        const res = await tasksAPI.getByProject(project.id);
        allTasks.push(...res.data.map(t => ({ ...t, project_name: project.name })));
      }
      setTasks(allTasks);
    } catch (error) {
      console.error('Failed to load tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadTasksForProject = async (projectId) => {
    setLoading(true);
    try {
      const res = await tasksAPI.getByProject(projectId);
      const project = projects.find(p => p.id === parseInt(projectId));
      setTasks(res.data.map(t => ({ ...t, project_name: project?.name })));
    } catch (error) {
      console.error('Failed to load tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await tasksAPI.updateStatus(taskId, newStatus);
      if (selectedProject === 'all') {
        loadAllTasks();
      } else {
        loadTasksForProject(selectedProject);
      }
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  const filteredTasks = statusFilter === 'all' ? tasks : tasks.filter(t => t.status === statusFilter);

  return (
    <div>
      <div className="page-header">
        <h1>My Tasks</h1>
      </div>

      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
        <select
          className="status-select"
          value={selectedProject}
          onChange={(e) => setSelectedProject(e.target.value)}
          style={{ padding: '10px 16px' }}
        >
          <option value="all">All Projects</option>
          {projects.map(project => (
            <option key={project.id} value={project.id}>{project.name}</option>
          ))}
        </select>

        <select
          className="status-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{ padding: '10px 16px' }}
        >
          <option value="all">All Status</option>
          <option value="todo">Todo</option>
          <option value="in_progress">In Progress</option>
          <option value="review">Review</option>
          <option value="done">Done</option>
        </select>
      </div>

      <div className="tasks-container">
        <div className="task-list">
          {loading ? (
            <div className="loading">Loading...</div>
          ) : filteredTasks.length > 0 ? (
            filteredTasks.map(task => (
              <div key={task.id} className="task-item">
                <div className={`task-status ${task.status}`}></div>
                <div className="task-content">
                  <div className="task-title">{task.title}</div>
                  <div className="task-meta">
                    <span>{task.project_name}</span>
                    {task.due_date && (
                      <span className={`due-date ${new Date(task.due_date) < new Date() && task.status !== 'done' ? 'overdue' : ''}`}>
                        Due: {new Date(task.due_date).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
                <select
                  className={`status-select ${task.status}`}
                  value={task.status}
                  onChange={(e) => handleStatusChange(task.id, e.target.value)}
                >
                  <option value="todo">Todo</option>
                  <option value="in_progress">In Progress</option>
                  <option value="review">Review</option>
                  <option value="done">Done</option>
                </select>
                <span className={`badge ${task.priority}`}>{task.priority}</span>
              </div>
            ))
          ) : (
            <div className="empty-state">
              <p>No tasks found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyTasks;
