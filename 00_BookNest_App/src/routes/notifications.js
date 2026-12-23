// =====================================================================
// MODULE 12: Notifications
// =====================================================================
const express = require('express');
const { Notification } = require('../models');
const { RULES, wholeNumberError, toNumber } = require('../validators');
const { requireAuth, isValidId } = require('../auth');

const router = express.Router();
router.use(requireAuth);

// Returns the notification only if it belongs to the logged-in user
async function findMine(req) {
  if (!isValidId(req.params.id)) return null;
  return Notification.findOne({ _id: req.params.id, user: req.user._id });
}

// GET /api/notifications?limit=10  -> newest first, limit must be 1-50
router.get('/', async (req, res) => {
  const limit = req.query.limit === undefined ? 10 : req.query.limit;
  const error = wholeNumberError(limit, 'Limit', RULES.notifLimit);
  if (error) return res.status(400).json({ error });

  const [notifications, total, unread] = await Promise.all([
    Notification.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(toNumber(limit)),
    Notification.countDocuments({ user: req.user._id }),
    Notification.countDocuments({ user: req.user._id, read: false }),
  ]);
  res.json({ total, unread, shown: notifications.length, notifications });
});

// PATCH /api/notifications/read-all
router.patch('/read-all', async (req, res) => {
  const result = await Notification.updateMany({ user: req.user._id, read: false }, { read: true });
  res.json({ message: 'All notifications marked as read', updated: result.modifiedCount });
});

// PATCH /api/notifications/:id/read
router.patch('/:id/read', async (req, res) => {
  const notification = await findMine(req);
  if (!notification) return res.status(404).json({ error: 'Notification not found' });
  notification.read = true;
  await notification.save();
  res.json({ message: 'Notification marked as read', notification });
});

// DELETE /api/notifications/:id
router.delete('/:id', async (req, res) => {
  const notification = await findMine(req);
  if (!notification) return res.status(404).json({ error: 'Notification not found' });
  await notification.deleteOne();
  res.json({ message: 'Notification deleted' });
});

module.exports = router;
