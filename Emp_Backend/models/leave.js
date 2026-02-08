const mongoose = require('mongoose');

const leaveSchema = new mongoose.Schema({
  employee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employee',
    required: true
  },
  startDate: {
    type: Date,
    required: [true, 'Please add start date']
  },
  endDate: {
    type: Date,
    required: [true, 'Please add end date']
  },
  reason: {
    type: String,
    required: [true, 'Please add reason for leave'],
    maxlength: [500, 'Reason cannot be more than 500 characters']
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  leaveType: {
    type: String,
    enum: ['sick', 'casual', 'vacation', 'personal', 'unpaid'],
    required: [true, 'Please add leave type']
  },
  days: {
    type: Number,
    required: [true, 'Please add number of days'],
    min: [1, 'Days must be at least 1']
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employee'
  },
  approvedDate: {
    type: Date
  },
  rejectionReason: {
    type: String,
    maxlength: [500, 'Rejection reason cannot be more than 500 characters']
  },
  documents: [{
    name: String,
    url: String
  }]
}, {
  timestamps: true
});

// Validate that end date is after start date
leaveSchema.pre('validate', function(next) {
  if (this.endDate < this.startDate) {
    next(new Error('End date must be after start date'));
  }
  next();
});

// Calculate days automatically if not provided
leaveSchema.pre('save', function(next) {
  if (this.startDate && this.endDate && !this.days) {
    const diffTime = Math.abs(this.endDate - this.startDate);
    this.days = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  }
  next();
});

module.exports = mongoose.model('Leave', leaveSchema);
