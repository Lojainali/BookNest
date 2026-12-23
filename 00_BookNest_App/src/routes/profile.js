// =====================================================================
// MODULE 4: User profile
// =====================================================================
const express = require('express');
const { RULES, cleanText, lengthError, phoneError } = require('../validators');
const { requireAuth, publicUser } = require('../auth');

const router = express.Router();
router.use(requireAuth); // every profile route needs a logged-in user

// GET /api/profile
router.get('/', (req, res) => {
  res.json({ user: publicUser(req.user) });
});

// PUT /api/profile  { name, phone, bio }
router.put('/', async (req, res) => {
  const { name, phone, bio } = req.body;
  const error = lengthError(name, 'Name', RULES.name)
    || phoneError(phone)
    || lengthError(bio, 'Bio', RULES.bio);
  if (error) return res.status(400).json({ error });

  req.user.name = cleanText(name);
  req.user.phone = cleanText(phone);
  req.user.bio = cleanText(bio);
  await req.user.save();
  res.json({ message: 'Profile updated successfully', user: publicUser(req.user) });
});

// DELETE /api/profile/bio  -> clears the bio
router.delete('/bio', async (req, res) => {
  req.user.bio = '';
  await req.user.save();
  res.json({ message: 'Bio removed', user: publicUser(req.user) });
});

module.exports = router;
