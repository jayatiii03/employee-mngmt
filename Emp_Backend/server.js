const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
require('dotenv').config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/employees', require('./routes/employee'));
app.use('/api/leaves', require('./routes/leave'));
app.use('/api/tasks', require('./routes/task'));
app.use('/api/announcements', require('./routes/announcement'));
// Add these lines:
app.use('/api/admin', require('./routes/adminroute'));
app.use('/api/employee', require('./routes/employeeroute'));

app.get('/', (req, res) => {
  res.json({ message: 'Employee Management System API' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Server Error'
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});