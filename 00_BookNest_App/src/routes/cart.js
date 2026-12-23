// =====================================================================
// MODULE 6: Cart
// =====================================================================
const express = require('express');
const { Book } = require('../models');
const { RULES, wholeNumberError, toNumber } = require('../validators');
const { requireAuth, isValidId } = require('../auth');

const router = express.Router();
router.use(requireAuth);

const round2 = (n) => Math.round(n * 100) / 100;

// Shipping rule: subtotal of 500 EGP or more ships free, otherwise 50 EGP
function shippingFor(subtotal) {
  if (subtotal === 0 || subtotal >= RULES.freeShippingFrom) return 0;
  return RULES.shippingFee;
}

// Builds the cart summary that the website shows (also used by checkout)
async function cartSummary(user) {
  const books = await Book.find({ _id: { $in: user.cart.map((item) => item.book) } });
  const items = [];
  for (const item of user.cart) {
    const book = books.find((b) => b.id === String(item.book));
    if (!book) continue; // book was deleted by the admin
    items.push({
      bookId: book.id, title: book.title, price: book.price, stock: book.stock,
      quantity: item.quantity, lineTotal: round2(book.price * item.quantity),
    });
  }
  const subtotal = round2(items.reduce((sum, i) => sum + i.lineTotal, 0));
  const shipping = shippingFor(subtotal);
  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  return { items, count, subtotal, shipping, total: round2(subtotal + shipping) };
}

// Checks a wanted quantity against the 1-10 rule and the stock
function quantityProblem(quantity, book) {
  if (book.stock === 0) return 'This book is out of stock';
  if (quantity > RULES.quantity.max) return `You can have at most ${RULES.quantity.max} copies of a book in your cart`;
  if (quantity > book.stock) return `Only ${book.stock} left in stock`;
  return null;
}

const findCartItem = (user, bookId) => user.cart.find((item) => String(item.book) === bookId);

// GET /api/cart
router.get('/', async (req, res) => {
  res.json(await cartSummary(req.user));
});

// POST /api/cart  { bookId, quantity }
router.post('/', async (req, res) => {
  const { bookId, quantity } = req.body;
  const book = isValidId(bookId) ? await Book.findById(bookId) : null;
  if (!book) return res.status(404).json({ error: 'Book not found' });

  const error = wholeNumberError(quantity, 'Quantity', RULES.quantity);
  if (error) return res.status(400).json({ error });

  const item = findCartItem(req.user, book.id);
  const newQuantity = (item ? item.quantity : 0) + toNumber(quantity);
  const problem = quantityProblem(newQuantity, book);
  if (problem) return res.status(400).json({ error: problem });

  if (item) item.quantity = newQuantity;
  else req.user.cart.push({ book: book._id, quantity: newQuantity });
  await req.user.save();
  res.status(201).json({ message: 'Added to cart', cart: await cartSummary(req.user) });
});

// PATCH /api/cart/:bookId  { quantity }  -> change the quantity of a cart line
router.patch('/:bookId', async (req, res) => {
  const item = findCartItem(req.user, req.params.bookId);
  if (!item) return res.status(404).json({ error: 'Book is not in your cart' });

  const error = wholeNumberError(req.body.quantity, 'Quantity', RULES.quantity);
  if (error) return res.status(400).json({ error });

  const book = await Book.findById(item.book);
  const problem = quantityProblem(toNumber(req.body.quantity), book);
  if (problem) return res.status(400).json({ error: problem });

  item.quantity = toNumber(req.body.quantity);
  await req.user.save();
  res.json({ message: 'Cart updated', cart: await cartSummary(req.user) });
});

// DELETE /api/cart/:bookId
router.delete('/:bookId', async (req, res) => {
  const item = findCartItem(req.user, req.params.bookId);
  if (!item) return res.status(404).json({ error: 'Book is not in your cart' });

  req.user.cart = req.user.cart.filter((i) => i !== item);
  await req.user.save();
  res.json({ message: 'Removed from cart', cart: await cartSummary(req.user) });
});

module.exports = router;
module.exports.cartSummary = cartSummary;
module.exports.quantityProblem = quantityProblem;
