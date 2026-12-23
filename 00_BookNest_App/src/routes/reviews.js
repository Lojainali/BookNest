// =====================================================================
// MODULE 9: Reviews (social feature) - rate a book 1-5 and comment
// =====================================================================
const express = require('express');
const { Book, Review } = require('../models');
const { RULES, cleanText, lengthError, wholeNumberError, toNumber } = require('../validators');
const { requireAuth, isValidId } = require('../auth');

const router = express.Router();

async function findBook(id) {
  return isValidId(id) ? Book.findById(id) : null;
}

function reviewError(body) {
  return wholeNumberError(body.rating, 'Rating', RULES.rating)
    || lengthError(body.comment, 'Comment', RULES.comment);
}

// GET /api/books/:id/reviews  (public)
router.get('/books/:id/reviews', async (req, res) => {
  const book = await findBook(req.params.id);
  if (!book) return res.status(404).json({ error: 'Book not found' });

  const reviews = await Review.find({ book: book._id }).sort({ createdAt: -1 });
  const total = reviews.reduce((sum, r) => sum + r.rating, 0);
  const average = reviews.length ? Math.round((total / reviews.length) * 10) / 10 : 0;
  res.json({ count: reviews.length, average, reviews });
});

// POST /api/books/:id/reviews  { rating, comment }
router.post('/books/:id/reviews', requireAuth, async (req, res) => {
  const book = await findBook(req.params.id);
  if (!book) return res.status(404).json({ error: 'Book not found' });

  const error = reviewError(req.body);
  if (error) return res.status(400).json({ error });

  if (await Review.exists({ book: book._id, user: req.user._id })) {
    return res.status(409).json({ error: 'You have already reviewed this book' });
  }
  const review = await Review.create({
    book: book._id, user: req.user._id, userName: req.user.name,
    rating: toNumber(req.body.rating), comment: cleanText(req.body.comment),
  });
  res.status(201).json({ message: 'Review added successfully', review });
});

// PUT /api/reviews/:id  { rating, comment }  -> edit my own review
router.put('/reviews/:id', requireAuth, async (req, res) => {
  const review = isValidId(req.params.id) ? await Review.findById(req.params.id) : null;
  if (!review) return res.status(404).json({ error: 'Review not found' });
  if (!review.user.equals(req.user._id)) {
    return res.status(403).json({ error: 'You can only change your own review' });
  }

  const error = reviewError(req.body);
  if (error) return res.status(400).json({ error });

  review.rating = toNumber(req.body.rating);
  review.comment = cleanText(req.body.comment);
  await review.save();
  res.json({ message: 'Review updated successfully', review });
});

// DELETE /api/reviews/:id  -> delete my own review
router.delete('/reviews/:id', requireAuth, async (req, res) => {
  const review = isValidId(req.params.id) ? await Review.findById(req.params.id) : null;
  if (!review) return res.status(404).json({ error: 'Review not found' });
  if (!review.user.equals(req.user._id)) {
    return res.status(403).json({ error: 'You can only delete your own review' });
  }
  await review.deleteOne();
  res.json({ message: 'Review deleted successfully' });
});

module.exports = router;
