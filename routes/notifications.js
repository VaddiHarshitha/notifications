const express = require('express');
const router = express.Router();
const Notification = require('../models/Notification');

// List all unread notifications for a user
router.get('/unread/:userId', async (req, res) => {
  const { userId } = req.params;
  const unread = await Notification.find({ userId, read: false });
  res.json(unread);
});

// Mark all notifications as read for a user
router.put('/mark-read/:userId', async (req, res) => {
  const { userId } = req.params;
  await Notification.updateMany({ userId, read: false }, { $set: { read: true } });
  res.json({ message: 'Marked as read' });
});

// Count total unread notifications
router.get('/count/:userId', async (req, res) => {
  const { userId } = req.params;
  const count = await Notification.countDocuments({ userId, read: false });
  res.json({ unreadCount: count });
});

// (Optional) Create a new notification
router.post('/create', async (req, res) => {
  const { userId, message } = req.body;
  const notification = new Notification({ userId, message });
  await notification.save();
  res.json(notification);
});

module.exports = router;

