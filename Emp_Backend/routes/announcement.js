const express = require('express');
const router = express.Router();
const {
  createAnnouncement,
  getAllAnnouncements,
  deleteAnnouncement
} = require('../controllers/announcementController');
const { protect, admin } = require('../middleware/auth');

router.post('/', protect, admin, createAnnouncement);
router.get('/', protect, getAllAnnouncements);
router.delete('/:id', protect, admin, deleteAnnouncement);

module.exports = router;