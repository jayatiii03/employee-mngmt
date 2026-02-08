const express = require('express');
const router = express.Router();
const {
  getAllEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  getAnalytics
} = require('../controllers/employeeController');
const { protect, admin } = require('../middleware/auth');

router.get('/', protect, getAllEmployees);
router.get('/analytics', protect, admin, getAnalytics);
router.get('/:id', protect, getEmployee);
router.post('/', protect, admin, createEmployee);
router.put('/:id', protect, admin, updateEmployee);
router.delete('/:id', protect, admin, deleteEmployee);

module.exports = router;