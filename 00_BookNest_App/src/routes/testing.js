// =====================================================================
// Test support (only when ENABLE_TEST_ROUTES=true in .env)
// Every automated test calls POST /api/test/reset first so it always
// starts from the same known data (see seed.js).
// =====================================================================
const express = require('express');
const { resetDatabase } = require('../seed');

const router = express.Router();

// POST /api/test/reset
router.post('/reset', async (req, res) => {
  await resetDatabase();
  res.json({ message: 'Test data reset' });
});

module.exports = router;
