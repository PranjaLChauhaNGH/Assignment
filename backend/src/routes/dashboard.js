const express = require('express');
const db = require('../db/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.get('/stats', authenticateToken, (req, res) => {
  try {
    const totalTasks = db.prepare(`
      SELECT COUNT(*) as count FROM tasks
      WHERE assigned_to = ?
    `).get(req.user.id).count;

    const todoTasks = db.prepare(`
      SELECT COUNT(*) as count FROM tasks
      WHERE assigned_to = ? AND status = 'todo'
    `).get(req.user.id).count;

    const inProgressTasks = db.prepare(`
      SELECT COUNT(*) as count FROM tasks
      WHERE assigned_to = ? AND status = 'in_progress'
    `).get(req.user.id).count;

    const reviewTasks = db.prepare(`
      SELECT COUNT(*) as count FROM tasks
      WHERE assigned_to = ? AND status = 'review'
    `).get(req.user.id).count;

    const doneTasks = db.prepare(`
      SELECT COUNT(*) as count FROM tasks
      WHERE assigned_to = ? AND status = 'done'
    `).get(req.user.id).count;

    const overdueTasks = db.prepare(`
      SELECT COUNT(*) as count FROM tasks
      WHERE assigned_to = ?
      AND due_date < date('now')
      AND status != 'done'
    `).get(req.user.id).count;

    const myProjects = db.prepare(`
      SELECT COUNT(*) as count FROM project_members
      WHERE user_id = ?
    `).get(req.user.id).count;

    const createdTasks = db.prepare(`
      SELECT COUNT(*) as count FROM tasks
      WHERE created_by = ?
    `).get(req.user.id).count;

    const recentTasks = db.prepare(`
      SELECT t.*, p.name as project_name, u.name as assigned_to_name
      FROM tasks t
      JOIN projects p ON t.project_id = p.id
      LEFT JOIN users u ON t.assigned_to = u.id
      WHERE t.assigned_to = ? OR t.created_by = ?
      ORDER BY t.updated_at DESC
      LIMIT 5
    `).all(req.user.id, req.user.id);

    const tasksByPriority = {
      urgent: db.prepare('SELECT COUNT(*) as count FROM tasks WHERE assigned_to = ? AND priority = ?').get(req.user.id, 'urgent').count,
      high: db.prepare('SELECT COUNT(*) as count FROM tasks WHERE assigned_to = ? AND priority = ?').get(req.user.id, 'high').count,
      medium: db.prepare('SELECT COUNT(*) as count FROM tasks WHERE assigned_to = ? AND priority = ?').get(req.user.id, 'medium').count,
      low: db.prepare('SELECT COUNT(*) as count FROM tasks WHERE assigned_to = ? AND priority = ?').get(req.user.id, 'low').count
    };

    res.json({
      total: totalTasks,
      todo: todoTasks,
      inProgress: inProgressTasks,
      review: reviewTasks,
      done: doneTasks,
      overdue: overdueTasks,
      myProjects,
      createdTasks,
      recentTasks,
      tasksByPriority
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch dashboard stats' });
  }
});

module.exports = router;
