// =====================================================================
// Authentication: MODULE 1 Login, MODULE 2 Signup, MODULE 3 Password reset
// =====================================================================
const crypto = require('crypto');
const express = require('express');
const { User, Session, Notification } = require('../models');
const { RULES, cleanText, lengthError, wholeNumberError, emailError, passwordError } = require('../validators');
const {
  hashPassword, verifyPassword, createSession, minutesFromNow, requireAuth, publicUser,
} = require('../auth');

const router = express.Router();
const LOCKED = `Account locked after ${RULES.maxLoginAttempts} failed attempts. Please reset your password.`;
const TEST_MODE = process.env.ENABLE_TEST_ROUTES === 'true';

// ---------------- MODULE 2: Signup ----------------
// POST /api/auth/signup  { name, email, password, age }
router.post('/signup', async (req, res) => {
  const { name, email, password, age } = req.body;
  const error = lengthError(name, 'Name', RULES.name)
    || emailError(email)
    || passwordError(password)
    || wholeNumberError(age, 'Age', RULES.age);
  if (error) return res.status(400).json({ error });

  const cleanEmail = cleanText(email).toLowerCase();
  if (await User.exists({ email: cleanEmail })) {
    return res.status(409).json({ error: 'Email is already registered' });
  }

  const user = await User.create({
    name: cleanText(name), email: cleanEmail, passwordHash: hashPassword(password), age: Number(age),
  });
  await Notification.create({ user: user._id, text: `Welcome to BookNest, ${user.name}!` });
  res.status(201).json({ message: 'Account created successfully', user: publicUser(user) });
});

// ---------------- MODULE 1: Login ----------------
// POST /api/auth/login  { email, password }
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const error = emailError(email) || lengthError(password, 'Password', RULES.password, false);
  if (error) return res.status(400).json({ error });

  const user = await User.findOne({ email: cleanText(email).toLowerCase() });
  if (!user) return res.status(401).json({ error: 'Invalid email or password' });
  if (user.failedLogins >= RULES.maxLoginAttempts) return res.status(423).json({ error: LOCKED });

  if (!verifyPassword(password, user.passwordHash)) {
    user.failedLogins += 1;
    await user.save();
    if (user.failedLogins >= RULES.maxLoginAttempts) return res.status(423).json({ error: LOCKED });
    const left = RULES.maxLoginAttempts - user.failedLogins;
    return res.status(401).json({
      error: `Invalid email or password. ${left} attempt${left === 1 ? '' : 's'} left`,
      attemptsLeft: left,
    });
  }

  user.failedLogins = 0;
  await user.save();
  const token = await createSession(user._id);
  res.json({ message: 'Login successful', token, user: publicUser(user) });
});

// POST /api/auth/logout
router.post('/logout', requireAuth, async (req, res) => {
  await req.authSession.deleteOne();
  res.json({ message: 'Logged out successfully' });
});

// GET /api/auth/me  -> who am I?
router.get('/me', requireAuth, (req, res) => {
  res.json({ user: publicUser(req.user) });
});

// ---------------- MODULE 3: Password reset ----------------
// Step 1: POST /api/auth/forgot  { email }  -> creates a 6-digit code valid for 10 minutes
router.post('/forgot', async (req, res) => {
  const error = emailError(req.body.email);
  if (error) return res.status(400).json({ error });

  const user = await User.findOne({ email: cleanText(req.body.email).toLowerCase() });
  if (!user) return res.status(404).json({ error: 'No account found with this email' });

  const code = String(crypto.randomInt(0, 1000000)).padStart(6, '0');
  user.resetCode = code;
  user.resetCodeExpires = minutesFromNow(RULES.resetCodeMinutes);
  await user.save();

  // There is no e-mail server in this project, so in test mode the code is returned
  // to the page ("demo code"). In production (ENABLE_TEST_ROUTES=false) it is hidden.
  const body = { message: 'Reset code sent to your email' };
  if (TEST_MODE) body.demoCode = code;
  res.json(body);
});

// Step 2: POST /api/auth/reset  { email, code, newPassword, confirmPassword }
router.post('/reset', async (req, res) => {
  const { email, newPassword, confirmPassword } = req.body;
  const code = String(req.body.code ?? '').trim();
  const error = emailError(email)
    || (/^\d{6}$/.test(code) ? null : 'Reset code must be exactly 6 digits')
    || passwordError(newPassword)
    || (newPassword === confirmPassword ? null : 'Passwords do not match');
  if (error) return res.status(400).json({ error });

  const user = await User.findOne({ email: cleanText(email).toLowerCase() });
  if (!user) return res.status(404).json({ error: 'No account found with this email' });
  if (!user.resetCode || user.resetCode !== code) return res.status(400).json({ error: 'Invalid reset code' });
  if (user.resetCodeExpires < new Date()) {
    return res.status(400).json({ error: 'Reset code has expired. Please request a new one.' });
  }
  if (verifyPassword(newPassword, user.passwordHash)) {
    return res.status(400).json({ error: 'New password must be different from the old password' });
  }

  user.passwordHash = hashPassword(newPassword);
  user.failedLogins = 0;            // a reset also unlocks a locked account
  user.resetCode = undefined;
  user.resetCodeExpires = undefined;
  await user.save();
  await Session.deleteMany({ user: user._id }); // log out everywhere
  await Notification.create({ user: user._id, text: 'Your password was changed.' });
  res.json({ message: 'Password has been reset. You can log in now.' });
});

module.exports = router;
