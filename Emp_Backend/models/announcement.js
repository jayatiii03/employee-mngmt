const mongoose = require('mongoose');

const announcementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add announcement title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  message: {
    type: String,
    required: [true, 'Please add announcement message'],
    maxlength: [2000, 'Message cannot be more than 2000 characters']
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employee',
    required: true
  },
  targetAudience: {
    type: String,
    enum: ['all', 'department', 'specific'],
    default: 'all'
  },
  department: {
    type: String,
    enum: ['IT', 'HR', 'Finance', 'Marketing', 'Operations', 'Sales', 'All']
  },
  targetEmployees: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employee'
  }],
  expiryDate: {
    type: Date
  },
  isActive: {
    type: Boolean,
    default: true
  },
  attachments: [{
    name: String,
    url: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  readBy: [{
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Employee'
    },
    readAt: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

// Check if announcement is expired
announcementSchema.virtual('isExpired').get(function() {
  return this.expiryDate && new Date() > this.expiryDate;
});

// Auto-deactivate expired announcements
announcementSchema.pre('save', function(next) {
  if (this.expiryDate && new Date() > this.expiryDate) {
    this.isActive = false;
  }
  next();
});

module.exports = mongoose.model('Announcement', announcementSchema);

