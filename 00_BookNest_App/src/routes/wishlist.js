// =====================================================================
// MODULE 10: Wishlist (social feature) - save up to 20 books for later
// =====================================================================
const express = require('express');
const { Book } = require('../models');
const { RULES } = require('../validators');
const { requireAuth, isValidId } = require('../auth');
const { quantityProblem } = require('./cart');

const router = express.Router();
router.use(requireAuth);

const inWishlist = (user, bookId) => user.wishlist.some((id) => String(id) === bookId);

// GET /api/wishlist
router.get('/', async (req, res) => {
  const books = await Book.find({ _id: { $in: req.user.wishlist } });
  // keep the order in which the user added the books
  const ordered = req.user.wishlist
    .map((id) => books.find((b) => b.id === String(id)))
    .filter(Boolean);
  res.json({ count: ordered.length, max: RULES.wishlistMax, books: ordered });
});

// POST /api/wishlist  { bookId }
router.post('/', async (req, res) => {
  const { bookId } = req.body;
  const book = isValidId(bookId) ? await Book.findById(bookId) : null;
  if (!book) return res.status(404).json({ error: 'Book not found' });
  if (inWishlist(req.user, book.id)) return res.status(409).json({ error: 'Book is already in your wishlist' });
  if (req.user.wishlist.length >= RULES.wishlistMax) {
    return res.status(400).json({ error: `Wishlist can hold at most ${RULES.wishlistMax} books` });
  }

  req.user.wishlist.push(book._id);
  await req.user.save();
  res.status(201).json({ message: 'Added to wishlist', count: req.user.wishlist.length });
});

// DELETE /api/wishlist/:bookId
router.delete('/:bookId', async (req, res) => {
  if (!inWishlist(req.user, req.params.bookId)) {
    return res.status(404).json({ error: 'Book is not in your wishlist' });
  }
  req.user.wishlist = req.user.wishlist.filter((id) => String(id) !== req.params.bookId);
  await req.user.save();
  res.json({ message: 'Removed from wishlist', count: req.user.wishlist.length });
});

// POST /api/wishlist/:bookId/move-to-cart  -> adds 1 copy to the cart and removes it from the wishlist
router.post('/:bookId/move-to-cart', async (req, res) => {
  const { bookId } = req.params;
  if (!inWishlist(req.user, bookId)) return res.status(404).json({ error: 'Book is not in your wishlist' });

  const book = await Book.findById(bookId);
  const item = req.user.cart.find((i) => String(i.book) === bookId);
  const problem = quantityProblem((item ? item.quantity : 0) + 1, book);
  if (problem) return res.status(400).json({ error: problem });

  if (item) item.quantity += 1;
  else req.user.cart.push({ book: book._id, quantity: 1 });
  req.user.wishlist = req.user.wishlist.filter((id) => String(id) !== bookId);
  await req.user.save();
  res.json({ message: 'Moved to cart', count: req.user.wishlist.length });
});

module.exports = router;
