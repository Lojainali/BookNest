// =====================================================================
// BookNest - website + REST API in one Express server
//   Website: http://localhost:3000
//   API:     http://localhost:3000/api/...
// =====================================================================
require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const { connectDB } = require('./src/db');
const { Book } = require('./src/models');
const { resetDatabase } = require('./src/seed');
const { RULES, CATEGORIES, CITIES } = require('./src/validators');

const app = express();
const PORT = Number(process.env.PORT || 3000);
const TEST_MODE = process.env.ENABLE_TEST_ROUTES === 'true';

app.use(express.json({ limit: '100kb' }));

// ----- API routes (one file per module) -----
app.use('/api/auth', require('./src/routes/auth'));                    // modules 1, 2, 3
app.use('/api/profile', require('./src/routes/profile'));              // module 4
app.use('/api/books', require('./src/routes/books'));                  // module 5
app.use('/api/cart', require('./src/routes/cart'));                    // module 6
app.use('/api/orders', require('./src/routes/orders'));                // modules 7, 8
app.use('/api', require('./src/routes/reviews'));                      // module 9
app.use('/api/wishlist', require('./src/routes/wishlist'));            // module 10
app.use('/api/admin', require('./src/routes/admin'));                  // module 11
app.use('/api/notifications', require('./src/routes/notifications'));  // module 12
if (TEST_MODE) app.use('/api/test', require('./src/routes/testing'));

// Small helper routes used by the website
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});
app.get('/api/meta', (req, res) => {
  res.json({ categories: CATEGORIES, cities: CITIES, rules: RULES, testMode: TEST_MODE });
});
app.use('/api', (req, res) => res.status(404).json({ error: 'API route not found' }));

// ----- Website (static HTML/CSS/JS pages in /public) -----
app.use(express.static(path.join(__dirname, 'public')));

// ----- Error handler -----
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON body' });
  console.error(err);
  res.status(500).json({ error: 'Something went wrong on the server' });
});

async function start() {
  await connectDB(process.env.MONGODB_URI);
  if ((await Book.countDocuments()) === 0) {
    await resetDatabase();
    console.log('Empty database: test data inserted.');
  }
  app.listen(PORT, () => {
    console.log(`BookNest is running at http://localhost:${PORT}  (test mode: ${TEST_MODE})`);
  });
}

start().catch((err) => {
  console.error('Could not start BookNest:', err.message);
  process.exit(1);
});
