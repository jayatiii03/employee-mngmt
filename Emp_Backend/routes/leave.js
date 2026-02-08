const express = require('express');
const router = express.Router();
const {
  createLeave,
  getAllLeaves,
  getMyLeaves,
  updateLeaveStatus,
  deleteLeave
} = require('../controllers/leaveController');
const { protect, admin } = require('../middleware/auth');

router.post('/', protect, createLeave);
router.get('/', protect, admin, getAllLeaves);
router.get('/my-leaves', protect, getMyLeaves);
router.put('/:id/status', protect, admin, updateLeaveStatus);
router.delete('/:id', protect, deleteLeave);

module.exports = router;