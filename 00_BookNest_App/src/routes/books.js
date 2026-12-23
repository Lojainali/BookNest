// =====================================================================
// MODULE 5: Search books (public, no login needed)
// =====================================================================
const express = require('express');
const { Book } = require('../models');
const { RULES, CATEGORIES, cleanText, numberError, toNumber } = require('../validators');
const { isValidId } = require('../auth');

const router = express.Router();

// Search text is used inside a regular expression, so special characters are escaped
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/books?q=code&category=Programming&minPrice=0&maxPrice=500
router.get('/', async (req, res) => {
  const q = cleanText(req.query.q) || '';
  const category = cleanText(req.query.category) || '';
  const minPrice = cleanText(req.query.minPrice) || '';
  const maxPrice = cleanText(req.query.maxPrice) || '';

  let error = null;
  if (q && (q.length < RULES.searchText.min || q.length > RULES.searchText.max)) {
    error = `Search text must be ${RULES.searchText.min}-${RULES.searchText.max} characters`;
  }
  if (!error && category && !CATEGORIES.includes(category)) error = 'Unknown category';
  if (!error && minPrice) error = numberError(minPrice, 'Minimum price', RULES.searchPrice);
  if (!error && maxPrice) error = numberError(maxPrice, 'Maximum price', RULES.searchPrice);
  if (!error && minPrice && maxPrice && toNumber(minPrice) > toNumber(maxPrice)) {
    error = 'Minimum price cannot be greater than maximum price';
  }
  if (error) return res.status(400).json({ error });

  const filter = {};
  if (q) {
    const pattern = new RegExp(escapeRegex(q), 'i');
    filter.$or = [{ title: pattern }, { author: pattern }];
  }
  if (category) filter.category = category;
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = toNumber(minPrice);
    if (maxPrice) filter.price.$lte = toNumber(maxPrice);
  }

  const books = await Book.find(filter).sort({ title: 1 });
  res.json({ count: books.length, books });
});

// GET /api/books/:id
router.get('/:id', async (req, res) => {
  const book = isValidId(req.params.id) ? await Book.findById(req.params.id) : null;
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.json({ book });
});

module.exports = router;
