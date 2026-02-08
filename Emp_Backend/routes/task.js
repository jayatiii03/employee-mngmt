const express = require('express');
const router = express.Router();
const {
  createTask,
  getMyTasks,
  updateTask,
  deleteTask
} = require('../controllers/taskController');
const { protect, admin } = require('../middleware/auth');

router.post('/', protect, admin, createTask);
router.get('/my-tasks', protect, getMyTasks);
router.put('/:id', protect, updateTask);
router.delete('/:id', protect, admin, deleteTask);

module.exports = router;