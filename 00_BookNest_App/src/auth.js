// =====================================================================
// auth.js - password hashing, sessions and the "must be logged in" checks
// =====================================================================
const crypto = require('crypto');
const mongoose = require('mongoose');
const { User, Session } = require('./models');

const SESSION_MINUTES = Number(process.env.SESSION_MINUTES || 30);

// Passwords are never stored in plain text: we store "salt:hash" (scrypt)
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  const [salt, hash] = stored.split(':');
  const attempt = crypto.scryptSync(password, salt, 64);
  return crypto.timingSafeEqual(attempt, Buffer.from(hash, 'hex'));
}

async function createSession(userId) {
  const token = crypto.randomBytes(24).toString('hex');
  await Session.create({ token, user: userId, expiresAt: minutesFromNow(SESSION_MINUTES) });
  return token;
}

function minutesFromNow(minutes) {
  return new Date(Date.now() + minutes * 60 * 1000);
}

// Middleware: request must send "Authorization: Bearer <token>"
async function requireAuth(req, res, next) {
  const header = req.get('Authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  const session = token ? await Session.findOne({ token }) : null;
  if (!session) return res.status(401).json({ error: 'Please log in first' });

  if (session.expiresAt < new Date()) {
    await session.deleteOne();
    return res.status(401).json({ error: 'Session expired. Please log in again.' });
  }

  const user = await User.findById(session.user);
  if (!user) return res.status(401).json({ error: 'Please log in first' });

  // idle timeout: every request keeps the session alive for SESSION_MINUTES more
  session.expiresAt = minutesFromNow(SESSION_MINUTES);
  await session.save();

  req.user = user;
  req.authSession = session;
  next();
}

// Middleware: only admins (used by the book management module)
function requireAdmin(req, res, next) {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admins only' });
  next();
}

// What we send back about a user (never the password hash)
function publicUser(user) {
  return {
    id: user.id, name: user.name, email: user.email, role: user.role,
    age: user.age, phone: user.phone, bio: user.bio,
  };
}

function isValidId(id) {
  return typeof id === 'string' && /^[0-9a-f]{24}$/i.test(id) && mongoose.isValidObjectId(id);
}

module.exports = {
  SESSION_MINUTES, hashPassword, verifyPassword, createSession, minutesFromNow,
  requireAuth, requireAdmin, publicUser, isValidId,
};
