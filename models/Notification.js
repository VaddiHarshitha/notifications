const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  message: String,
  userId: String,
  read: { type: Boolean, default: false },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Notification', notificationSchema);

