const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Employee = require('../models/employee');
const Leave = require('../models/leave');
const Task = require('../models/task');
const Announcement = require('../models/announcement');

// Get employee dashboard stats
router.get('/dashboard/stats', protect, async (req, res) => {
  try {
    const employeeId = req.employee._id;

    const totalTasks = await Task.countDocuments({ employee: employeeId });
    const pendingTasks = await Task.countDocuments({ employee: employeeId, status: 'pending' });
    const completedTasks = await Task.countDocuments({ employee: employeeId, status: 'completed' });
    
    const totalLeaves = await Leave.countDocuments({ employee: employeeId });
    const pendingLeaves = await Leave.countDocuments({ employee: employeeId, status: 'pending' });
    const approvedLeaves = await Leave.countDocuments({ employee: employeeId, status: 'approved' });

    const employee = await Employee.findById(employeeId);
    const remainingLeaves = employee.totalLeaves - employee.usedLeaves;

    res.status(200).json({
      success: true,
      data: {
        totalTasks,
        pendingTasks,
        completedTasks,
        totalLeaves,
        pendingLeaves,
        approvedLeaves,
        remainingLeaves,
        totalAvailableLeaves: employee.totalLeaves,
        usedLeaves: employee.usedLeaves
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get my profile
router.get('/profile', protect, async (req, res) => {
  try {
    const employee = await Employee.findById(req.employee._id).select('-password');
    
    res.status(200).json({
      success: true,
      data: employee
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Update my profile
router.put('/profile', protect, async (req, res) => {
  try {
    // Don't allow changing role, email, or password through this route
    delete req.body.role;
    delete req.body.email;
    delete req.body.password;

    const employee = await Employee.findByIdAndUpdate(
      req.employee._id,
      req.body,
      { new: true, runValidators: true }
    ).select('-password');

    res.status(200).json({
      success: true,
      data: employee
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Get my tasks
router.get('/tasks', protect, async (req, res) => {
  try {
    const { status } = req.query;
    let query = { employee: req.employee._id };
    
    if (status) query.status = status;

    const tasks = await Task.find(query).sort({ dueDate: 1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Update task status
router.put('/tasks/:id', protect, async (req, res) => {
  try {
    const task = await Task.findOne({ 
      _id: req.params.id, 
      employee: req.employee._id 
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        error: 'Task not found'
      });
    }

    task.status = req.body.status || task.status;
    await task.save();

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Get my leave requests
router.get('/leaves', protect, async (req, res) => {
  try {
    const leaves = await Leave.find({ employee: req.employee._id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: leaves.length,
      data: leaves
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Apply for leave
router.post('/leaves', protect, async (req, res) => {
  try {
    const leave = await Leave.create({
      ...req.body,
      employee: req.employee._id
    });

    res.status(201).json({
      success: true,
      data: leave
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Delete my leave request (only if pending)
router.delete('/leaves/:id', protect, async (req, res) => {
  try {
    const leave = await Leave.findOne({ 
      _id: req.params.id, 
      employee: req.employee._id,
      status: 'pending'
    });

    if (!leave) {
      return res.status(404).json({
        success: false,
        error: 'Leave request not found or cannot be deleted'
      });
    }

    await leave.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Leave request deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get all announcements
router.get('/announcements', protect, async (req, res) => {
  try {
    const announcements = await Announcement.find()
      .populate('createdBy', 'name')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: announcements.length,
      data: announcements
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;
