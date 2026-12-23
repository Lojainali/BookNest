// =====================================================================
// MODULE 11: Book management (content management, admins only)
// =====================================================================
const express = require('express');
const { Book, User, Review } = require('../models');
const {
  RULES, CATEGORIES, cleanText, lengthError, numberError, wholeNumberError, toNumber,
} = require('../validators');
const { requireAuth, requireAdmin, isValidId } = require('../auth');

const router = express.Router();
router.use(requireAuth, requireAdmin);

function bookError(body) {
  return lengthError(body.title, 'Title', RULES.bookTitle)
    || lengthError(body.author, 'Author', RULES.author)
    || (CATEGORIES.includes(body.category) ? null : 'Please choose a valid category')
    || numberError(body.price, 'Price', RULES.bookPrice)
    || wholeNumberError(body.stock, 'Stock', RULES.stock)
    || lengthError(body.description, 'Description', RULES.description);
}

function bookFields(body) {
  return {
    title: cleanText(body.title),
    author: cleanText(body.author),
    category: body.category,
    price: Math.round(toNumber(body.price) * 100) / 100,
    stock: toNumber(body.stock),
    description: cleanText(body.description),
  };
}

// Same title (ignoring upper/lower case) is not allowed twice
async function titleTaken(title, exceptId) {
  const escaped = title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const filter = { title: new RegExp(`^${escaped}$`, 'i') };
  if (exceptId) filter._id = { $ne: exceptId };
  return Book.exists(filter);
}

// GET /api/admin/books
router.get('/books', async (req, res) => {
  const books = await Book.find().sort({ title: 1 });
  res.json({ count: books.length, books });
});

// POST /api/admin/books  { title, author, category, price, stock, description }
router.post('/books', async (req, res) => {
  const error = bookError(req.body);
  if (error) return res.status(400).json({ error });
  const fields = bookFields(req.body);
  if (await titleTaken(fields.title)) return res.status(409).json({ error: 'A book with this title already exists' });

  const book = await Book.create(fields);
  res.status(201).json({ message: 'Book added successfully', book });
});

// PUT /api/admin/books/:id
router.put('/books/:id', async (req, res) => {
  const book = isValidId(req.params.id) ? await Book.findById(req.params.id) : null;
  if (!book) return res.status(404).json({ error: 'Book not found' });

  const error = bookError(req.body);
  if (error) return res.status(400).json({ error });
  const fields = bookFields(req.body);
  if (await titleTaken(fields.title, book._id)) {
    return res.status(409).json({ error: 'A book with this title already exists' });
  }

  Object.assign(book, fields);
  await book.save();
  res.json({ message: 'Book updated successfully', book });
});

// DELETE /api/admin/books/:id  -> also removes it from carts, wishlists and reviews
router.delete('/books/:id', async (req, res) => {
  const book = isValidId(req.params.id) ? await Book.findById(req.params.id) : null;
  if (!book) return res.status(404).json({ error: 'Book not found' });

  await book.deleteOne();
  await User.updateMany({}, { $pull: { cart: { book: book._id }, wishlist: book._id } });
  await Review.deleteMany({ book: book._id });
  res.json({ message: 'Book deleted successfully' });
});

module.exports = router;
